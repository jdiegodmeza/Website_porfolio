// Generates neutral placeholder photos so the site runs before real photos exist.
// Usage: npm run placeholders   (never overwrites a file that already exists)
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'src/assets/photos');
mkdirSync(dir, { recursive: true });

const files = [
  ['hero-desktop.jpg', 2400, 1350, 'HERO · DESKTOP · 16:9'],
  ['hero-mobile.jpg', 1080, 1620, 'HERO · MOBILE · 2:3'],
  ['about-pit.jpg', 1200, 1500, 'ABOUT · IN THE PIT · 4:5'],
  ...Array.from({ length: 12 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    const wide = [0, 4, 7, 10].includes(i);
    return wide
      ? [`placeholder-${n}.jpg`, 1920, 1080, `PHOTO ${n} · WIDE · 16:9`]
      : [`placeholder-${n}.jpg`, 1200, 1500, `PHOTO ${n} · TALL · 4:5`];
  }),
];

for (const [name, w, h, label] of files) {
  const out = join(dir, name);
  if (existsSync(out)) { console.log(`skip  ${name} (exists)`); continue; }
  const size = Math.round(Math.min(w, h) / 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="#1A1A1E"/>
    <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#34343A" stroke-width="2"/>
    <text x="50%" y="50%" fill="#9A9AA2" font-family="DejaVu Sans, Arial, sans-serif" font-size="${size}"
      font-weight="600" letter-spacing="2" text-anchor="middle" dominant-baseline="middle">${label}</text>
    <text x="50%" y="${h / 2 + size * 1.8}" fill="#5c5c64" font-family="DejaVu Sans, Arial, sans-serif"
      font-size="${Math.round(size * 0.6)}" text-anchor="middle" dominant-baseline="middle">${w} × ${h}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(out);
  console.log(`made  ${name}`);
}
