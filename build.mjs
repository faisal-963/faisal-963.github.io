// Builds dist/ from src/: one HTML page per language plus the static files. No dependencies.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { languages, site } from './src/content.mjs';
import { page } from './src/template.mjs';

rmSync('dist', { recursive: true, force: true });

for (const [code, language] of Object.entries(languages)) {
    mkdirSync(`dist/${language.path}`, { recursive: true });
    writeFileSync(`dist/${language.path}index.html`, page(code, language, language.path ? '../' : ''));
}

for (const file of ['style.css', 'favicon.svg', 'fonts', 'images', site.cv]) {
    cpSync(`src/${file}`, `dist/${file}`, { recursive: true });
}

console.log('Built dist/');
