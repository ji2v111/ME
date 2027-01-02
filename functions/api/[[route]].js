// Tasks API for tasks.ismailorabi.pages.dev
// Every request must carry a valid Cloudflare Access token for an allowed email.
const TEAM = 'https://mute-scene-4a59.cloudflareaccess.com';
let keyCache = null, keyAt = 0;

const j = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const b64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
const txt = u => new TextDecoder().decode(u);

async function keys() {
  if (keyCache && Date.now() - keyAt < 3600e3) return keyCache;
  const r = await fetch(TEAM + '/cdn-cgi/access/certs');
  const { keys: list } = await r.json();
  keyCache = await Promise.all(list.map(async k => ({
    kid: k.kid,
    key: await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
  })));
  keyAt = Date.now();
  return keyCache;
}

async function who(req, env) {
  let t = req.headers.get('Cf-Access-Jwt-Assertion');
  if (!t) { const m = /(?:^|;\s*)CF_Authorization=([^;]+)/.exec(req.headers.get('Cookie') || ''); t = m && m[1]; }
  if (!t || !env.ACCESS_AUD) return null;
  const parts = t.split('.'); if (parts.length !== 3) return null;
  try {
    const head = JSON.parse(txt(b64u(parts[0])));
    const k = (await keys()).find(x => x.kid === head.kid); if (!k) return null;
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k.key, b64u(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!ok) return null;
    const p = JSON.parse(txt(b64u(parts[1])));
    if (!p.exp || p.exp * 1000 < Date.now()) return null;
    const aud = Array.isArray(p.aud) ? p.aud : [p.aud];
    if (!aud.includes(env.ACCESS_AUD)) return null;
    const allowed = (env.ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    if (!allowed.includes(String(p.email || '').toLowerCase())) return null;
    return p.email;
  } catch (e) { return null; }
}

const ID = /^[A-Za-z0-9_-]{1,64}$/;
const FIELDS = new Set(['title', 'title_en', 'note', 'note_en', 'rank', 'pri', 'parent', 'order', 'done', 'doneAt', 'due', 'group', 'group_en', 'flag', 'flag_en', 'state']);
function clean(patch) {
  const out = {};
  for (const [k, v] of Object.entries(patch || {})) {
    if (!FIELDS.has(k)) continue;
    if (v === null || typeof v === 'boolean' || typeof v === 'number') out[k] = v;
    else if (typeof v === 'string') out[k] = v.slice(0, 1000);
  }
  return out;
}
async function getDoc(env, path) {
  const r = await env.DB.prepare('SELECT data FROM docs WHERE path=?').bind(path).first();
  return r ? JSON.parse(r.data) : null;
}
const put = (env, path, data) => env.DB.prepare("INSERT INTO docs(path,data,updated_at) VALUES(?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now')) ON CONFLICT(path) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at").bind(path, JSON.stringify(data));

export async function onRequest({ request, env, params }) {
  const email = await who(request, env);
  if (!email) return j({ error: 'not signed in' }, 401);
  if (!env.DB) return j({ error: 'no database' }, 500);
  const route = params.route || [];
  const m = request.method;
  try {
    if (route[0] === 'tasks' && route.length === 1 && m === 'GET') {
      const { results } = await env.DB.prepare('SELECT path,data,updated_at FROM docs').all();
      const tasks = [], meta = {};
      for (const r of results) {
        const d = JSON.parse(r.data);
        if (r.path.startsWith('tasks/')) tasks.push({ id: r.path.slice(6), ...d, updatedAt: r.updated_at });
        else if (r.path === 'meta/info') Object.assign(meta, d, { rowUpdatedAt: r.updated_at });
      }
      return j({ tasks, meta, me: email });
    }
    if (route[0] === 'tasks' && route.length === 1 && m === 'POST') {
      const body = await request.json();
      const data = clean(body.data);
      if (!data.title && !data.title_en) return j({ error: 'title needed' }, 400);
      const id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await put(env, 'tasks/' + id, { done: false, state: 'open', ...data, by: 'you', createdAt: new Date().toISOString() }).run();
      return j({ id });
    }
    if (route[0] === 'tasks' && route.length === 2 && ID.test(route[1])) {
      const path = 'tasks/' + route[1];
      const cur = await getDoc(env, path);
      if (!cur) return j({ error: 'not found' }, 404);
      if (m === 'PATCH') {
        const next = { ...cur, ...clean((await request.json()).patch) };
        await put(env, path, next).run();
        return j({ ok: true, task: next });
      }
      if (m === 'DELETE') {
        if (cur.by !== 'you') return j({ error: 'only your own tasks can be deleted' }, 403);
        await env.DB.prepare(`DELETE FROM docs WHERE path=? OR json_extract(data,'$.parent')=?`).bind(path, route[1]).run();
        return j({ ok: true });
      }
    }
    if (route[0] === 'reorder' && m === 'POST') {
      const { ids, field } = await request.json();
      const f = field === 'order' ? 'order' : 'rank';
      if (!Array.isArray(ids) || ids.length > 200 || !ids.every(x => ID.test(x))) return j({ error: 'bad ids' }, 400);
      const stmts = ids.map((id, i) => env.DB.prepare(`UPDATE docs SET data=json_set(data,'$.${f}',?), updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE path=?`).bind(i + 1, 'tasks/' + id));
      await env.DB.batch(stmts);
      return j({ ok: true });
    }
    return j({ error: 'not found' }, 404);
  } catch (e) {
    return j({ error: 'server error' }, 500);
  }
}
