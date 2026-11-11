// Renders the static social-preview and touch icons into src/app.
// Run with: node scripts/brand-images.mjs
import sharp from "sharp";

const paper = "#f4f2ed";
const ink = "#151514";
const signal = "#f05a1a";

const mark = (x, y, s, color) => `
  <g transform="translate(${x} ${y}) scale(${s / 32})" fill="none">
    <rect x="2" y="2" width="28" height="28" rx="8" stroke="${color}" stroke-width="2"/>
    <circle cx="11.5" cy="16" r="5.5" stroke="${color}" stroke-width="2"/>
    <rect x="18.5" y="9" width="4" height="14" rx="1.4" fill="${color}"/>
  </g>`;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${paper}"/>
  ${mark(80, 72, 56, ink)}
  <text x="152" y="110" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" font-weight="500" fill="${ink}">Binary Studio</text>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="96" letter-spacing="-2" fill="${ink}">Websites and software,</text>
  <text x="80" y="438" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="96" letter-spacing="-2" fill="${ink}">built properly.</text>
  <rect x="80" y="520" width="1040" height="1" fill="${ink}" fill-opacity="0.15"/>
  <rect x="80" y="556" width="12" height="12" fill="${signal}"/>
  <text x="106" y="567" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="1.5" fill="#63625d">WEB DESIGN &amp; DEVELOPMENT STUDIO</text>
  <text x="1120" y="567" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="20" fill="#63625d">binary-studio.netlify.app</text>
</svg>`;

const touch = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="${ink}"/>
  ${mark(40, 40, 100, paper)}
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("src/app/opengraph-image.png");
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("src/app/twitter-image.png");
await sharp(Buffer.from(touch)).png().toFile("src/app/apple-icon.png");
console.log("Brand images written.");
