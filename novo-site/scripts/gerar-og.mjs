// Gera public/img/og-image.png (1200x630), a imagem que aparece quando o link
// é compartilhado no LinkedIn, WhatsApp etc. Usa o mesmo monitor da página inicial.
// Rodar com: npm run og

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const raiz = new URL('..', import.meta.url);
const monitorAstro = readFileSync(new URL('src/components/Monitor.astro', raiz), 'utf8');

const inicio = monitorAstro.indexOf('<svg viewBox');
const fim = monitorAstro.indexOf('</svg>', inicio) + '</svg>'.length;
if (inicio < 0 || fim <= inicio) throw new Error('Não achei o <svg> do monitor em Monitor.astro');

const monitor = monitorAstro
  .slice(inicio, fim)
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace('<svg viewBox', '<svg x="676" y="92" width="452" height="398" viewBox');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="og-luz" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#96c3cd" stop-opacity="0.30" />
      <stop offset="1" stop-color="#96c3cd" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0d1015" />
  <ellipse cx="902" cy="250" rx="380" ry="300" fill="url(#og-luz)" />
  <rect x="0" y="540" width="1200" height="1" fill="#262d37" />

  <text x="72" y="96" font-family="Verdana" font-size="20" font-weight="bold" fill="#e2ddd1">guinino</text>

  <text x="68" y="262" font-family="Verdana" font-size="78" font-weight="bold" letter-spacing="-3" fill="#e2ddd1">Guilherme</text>
  <text x="68" y="346" font-family="Verdana" font-size="78" font-weight="bold" letter-spacing="-3" fill="#e2ddd1">Canina</text>
  <text x="72" y="398" font-family="Courier New" font-size="24" font-weight="bold" fill="#d0393f">desenvolvedor full stack · Amparo - SP</text>
  <text x="72" y="446" font-family="Verdana" font-size="19" fill="#c3c8cf">App em produção na Google Play · React · Node.js · C#</text>

  <text x="72" y="590" font-family="Courier New" font-size="22" fill="#8e96a0">guinino.dev.br</text>
  <text x="1128" y="590" text-anchor="end" font-family="Courier New" font-size="18" fill="#8e96a0">projetos · trabalho · contato</text>

  ${monitor}
</svg>`;

const png = new Resvg(og, {
  fitTo: { mode: 'width', value: 1200 },
  font: { loadSystemFonts: true, defaultFontFamily: 'Verdana' },
}).render().asPng();

const destino = new URL('public/img/og-image.png', raiz);
writeFileSync(destino, png);
console.log(`ok: ${fileURLToPath(destino)} (${Math.round(png.length / 1024)} KB)`);
