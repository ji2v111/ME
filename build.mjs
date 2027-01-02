// فرع tasks: يبني موقع المهام الخاص على tasks.ismailorabi.pages.dev
// الملفات في tasks/public، والـ API في functions/api (محمي بـ Cloudflare Access)
import { cpSync, rmSync } from 'fs';
process.chdir(new URL('.', import.meta.url).pathname);
rmSync('dist', { recursive: true, force: true });
cpSync('tasks/public', 'dist', { recursive: true });
console.log('built tasks site into dist/');
