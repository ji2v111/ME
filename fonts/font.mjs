// يفك تشفير خط ثمانية وقت البناء. المفتاح: THMANYAH_FONT_KEY (32 بايت، base64)
import { createDecipheriv } from 'node:crypto';
import { readFileSync } from 'node:fs';
export function loadFont() {
  const key = Buffer.from(process.env.THMANYAH_FONT_KEY ?? '', 'base64');
  if (key.length !== 32) throw new Error('THMANYAH_FONT_KEY غير موجود أو غير صحيح. أضفه في متغيرات البيئة.');
  const f = readFileSync(new URL('./thmanyah.enc', import.meta.url));
  const d = createDecipheriv('aes-256-gcm', key, f.subarray(0, 12));
  d.setAuthTag(f.subarray(12, 28));
  return Buffer.concat([d.update(f.subarray(28)), d.final()]);
}
