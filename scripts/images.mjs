// One-off: crop client photos and export WebP srcset variants into public/img.
import sharp from "sharp";
import path from "node:path";
const P = "../content/client-photos/";
const out = "public/img/";
const jobs = [
  { src: P + "photo_2024-11-11_00-56-03.jpg", name: "hero-lab", crop: { left: 0, top: 30, width: 959, height: 1199 }, widths: [480, 720, 960] },
  { src: P + "404_184_016.jpg", name: "day-lessons", crop: { left: 0, top: 170, width: 1280, height: 853 }, widths: [640, 960, 1280] },
  { src: P + "photo_2024-09-13_14-41-19.jpg", name: "day-kitchen", crop: { left: 0, top: 230, width: 960, height: 640 }, widths: [480, 960] },
  { src: P + "photo_2024-08-31_17-10-21.jpg", name: "day-yard", crop: { left: 0, top: 600, width: 960, height: 640 }, widths: [480, 960] },
  { src: P + "photo_2024-10-11_18-39-50.jpg", name: "day-studio", crop: { left: 0, top: 60, width: 960, height: 1200 }, widths: [480, 720, 960] },
  { src: P + "1947_2013_014.jpg", name: "beyond-robotics", crop: { left: 420, top: 0, width: 3906, height: 2604 }, widths: [800, 1280, 1920] },
];
for (const j of jobs) {
  const base = sharp(j.src).rotate().extract(j.crop);
  const buf = await base.toBuffer();
  for (const w of j.widths) {
    const info = await sharp(buf).resize({ width: w }).webp({ quality: 74 }).toFile(path.join(out, `${j.name}-${w}.webp`));
    console.log(j.name, w, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
}
await sharp("../audit/client-img/header-logo2.png").toFile(out + "logo-color.png");
await sharp("../audit/client-img/header-logo.png").toFile(out + "logo-white.png");
