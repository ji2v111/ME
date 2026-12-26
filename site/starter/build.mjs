// نفس أمر البناء للموقع الرئيسي: ينسخ site/ إلى dist/
import { rmSync, cpSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
