// THMANYAH_FONT_KEY=... node build.mjs  ->  dist/ (النسخة المنشورة على ismailorabi.pages.dev)
import { cpSync, rmSync } from 'fs';
const version = 'v-05';
process.chdir(new URL('.', import.meta.url).pathname);
const root = process.cwd();
await import(`./${version}/build.mjs`);
process.chdir(root);
rmSync('dist', { recursive: true, force: true });
cpSync(`${version}/dist`, 'dist', { recursive: true });
