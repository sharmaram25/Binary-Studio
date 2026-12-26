// Generates every image the site serves from the sources in assets/.
//   public/work/<slug>-<width>.webp   responsive project screenshots
//   public/apps/<slug>/<screen>-<width>.webp   phone screens
//   public/og/<slug>.jpg              social preview for each case study
//   public/founder/*.webp             founder portrait and avatar
//   src/app/*.png                     default social preview and touch icon
// Run with: npm run images   (Node 22.18 or newer)
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { imageWidths, phoneScreenMax } from "../src/lib/image-widths.mjs";
import { projects } from "../src/lib/projects.ts";

const paper = "#f3f1ec";
const ink = "#121211";
const muted = "#5f5e59";
const font = path.resolve("assets/archivo-display.ttf");

const mark = (x, y, size, color) => `
  <g transform="translate(${x} ${y}) scale(${size / 32})" fill="none">
    <rect x="2" y="2" width="28" height="28" rx="8" stroke="${color}" stroke-width="2"/>
    <circle cx="11.5" cy="16" r="5.5" stroke="${color}" stroke-width="2"/>
    <rect x="18.5" y="9" width="4" height="14" rx="1.4" fill="${color}"/>
  </g>`;

const svg = (width, height, body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`);

/** Text set in the brand face. `size` is in pixels. */
const text = (value, size, color) =>
  sharp({
    text: {
      text: `<span foreground="${color}">${value}</span>`,
      font: `Archivo ${size}`,
      fontfile: font,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer();

await mkdir("public/work", { recursive: true });
await mkdir("public/og", { recursive: true });

const sources = await readdir("assets/work");

const phoneWidths = imageWidths.filter((width) => width <= phoneScreenMax);

/** Phone screens at each web size, plus a social preview with the first three side by side. */
async function writePhoneScreens(project) {
  const folder = `public/apps/${project.slug}`;
  await mkdir(folder, { recursive: true });
  const files = project.screens.map((screen) => `assets/apps/${project.slug}/${screen.name}.webp`);

  await Promise.all(
    project.screens.flatMap((screen, i) =>
      phoneWidths.map((width) =>
        sharp(files[i])
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 82, effort: 6 })
          .toFile(`${folder}/${screen.name}-${width}.webp`),
      ),
    ),
  );

  const phone = { width: 246, height: 536 };
  const corners = svg(phone.width, phone.height, `<rect width="100%" height="100%" rx="20"/>`);
  const phones = await Promise.all(
    files.slice(0, 3).map((file) =>
      sharp(file)
        .resize({ ...phone, position: "top" })
        .composite([{ input: corners, blend: "dest-in" }])
        .png()
        .toBuffer(),
    ),
  );
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: project.tone } })
    .composite(phones.map((input, i) => ({ input, left: 477 + (i - 1) * 300, top: 47 })))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${project.slug}.jpg`);
}

await Promise.all(
  projects.map(async (project) => {
    if (project.screens) return writePhoneScreens(project);

    const file = sources.find((name) => path.parse(name).name === project.slug);
    if (!file) throw new Error(`No screenshot in assets/work for "${project.slug}"`);
    const source = path.join("assets/work", file);

    await Promise.all(
      imageWidths.map((width) =>
        sharp(source)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 80, effort: 6 })
          .toFile(`public/work/${project.slug}-${width}.webp`),
      ),
    );

    const shot = await sharp(source).resize({ width: 1040, height: 500, fit: "inside" }).toBuffer({ resolveWithObject: true });
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: project.tone } })
      .composite([
        {
          input: shot.data,
          left: Math.round((1200 - shot.info.width) / 2),
          top: Math.round((630 - shot.info.height) / 2),
        },
      ])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(`public/og/${project.slug}.jpg`);
  }),
);

await mkdir("public/founder", { recursive: true });
const portrait = "assets/founder/portrait.jpg";
// The avatar is a square around the face, in pixels of the portrait.
const face = { left: 196, top: 69, width: 992, height: 992 };

await Promise.all([
  ...imageWidths.map((width) =>
    sharp(portrait)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74, effort: 6 })
      .toFile(`public/founder/portrait-${width}.webp`),
  ),
  sharp(portrait)
    .extract(face)
    .resize(imageWidths[0])
    .webp({ quality: 74, effort: 6 })
    .toFile(`public/founder/avatar-${imageWidths[0]}.webp`),
]);

const social = await sharp({ create: { width: 1200, height: 630, channels: 3, background: paper } })
  .composite([
    { input: svg(56, 56, mark(0, 0, 56, ink)), left: 80, top: 72 },
    { input: await text("Binary Studio", 30, ink), left: 152, top: 88 },
    { input: await text("Websites and", 112, ink), left: 76, top: 212 },
    { input: await text("software you", 112, ink), left: 76, top: 326 },
    { input: await text("can rely on.", 112, ink), left: 76, top: 440 },
    { input: await text("Design and development studio", 22, muted), left: 776, top: 92 },
  ])
  .png({ compressionLevel: 9, palette: true })
  .toBuffer();
await sharp(social).toFile("src/app/opengraph-image.png");
await sharp(social).toFile("src/app/twitter-image.png");

await sharp(svg(180, 180, `<rect width="180" height="180" fill="${ink}"/>${mark(40, 40, 100, paper)}`))
  .png()
  .toFile("src/app/apple-icon.png");

console.log("Images written.");
