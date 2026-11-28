import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const RAW_DIR = path.join(ROOT_DIR, 'raw-assets');
const OUT_ASSETS_DIR = path.join(ROOT_DIR, 'src', 'assets', 'images');
const OUT_PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const SPECS = [
  { key: 'hero-pool', maxWidth: 1600, generateOg: true, optional: false },
  { key: 'coach-roger', maxWidth: 960, generateOg: false, optional: false },
  { key: 'logo-croll-sport', maxWidth: 512, generateOg: false, optional: true },
  // Add optional gallery photos inside raw-assets/ anytime and re-run `npm run optimize:images`
  { key: 'small-groups-training', maxWidth: 1200, generateOg: false, optional: true },
  { key: 'safety-pool', maxWidth: 1200, generateOg: false, optional: true },
  { key: 'style-crol', maxWidth: 1200, generateOg: false, optional: true },
  { key: 'style-espalda', maxWidth: 1200, generateOg: false, optional: true },
  { key: 'style-pecho', maxWidth: 1200, generateOg: false, optional: true },
  { key: 'style-mariposa', maxWidth: 1200, generateOg: false, optional: true },
];

const SUPPORTED_EXTS = ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.tiff'];

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function findInputFile(key, cliOverrides) {
  if (cliOverrides.has(key)) {
    const candidate = path.resolve(cliOverrides.get(key));
    if (existsSync(candidate)) return candidate;
  }

  if (!existsSync(RAW_DIR)) return null;
  const files = readdirSync(RAW_DIR);
  for (const ext of SUPPORTED_EXTS) {
    const match = files.find((file) => file.toLowerCase() === `${key}${ext}`);
    if (match) return path.join(RAW_DIR, match);
  }
  return null;
}

async function run() {
  mkdirSync(OUT_ASSETS_DIR, { recursive: true });
  mkdirSync(OUT_PUBLIC_DIR, { recursive: true });

  const cliOverrides = new Map();
  for (const arg of process.argv.slice(2)) {
    const eqIndex = arg.indexOf('=');
    if (eqIndex > 0) {
      cliOverrides.set(arg.slice(0, eqIndex), arg.slice(eqIndex + 1));
    }
  }

  let processed = 0;

  for (const spec of SPECS) {
    const inputPath = findInputFile(spec.key, cliOverrides);
    if (!inputPath) {
      if (!spec.optional) {
        console.warn(`[skip] No source image found for "${spec.key}" in ${RAW_DIR}`);
      } else {
        console.log(`[optional] "${spec.key}" not provided (skipped).`);
      }
      continue;
    }

    const inputSize = statSync(inputPath).size;
    const outputPath = path.join(OUT_ASSETS_DIR, `${spec.key}.webp`);

    const info = await sharp(inputPath)
      .rotate()
      .resize({
        width: spec.maxWidth,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 6,
        smartSubsample: true,
      })
      .toFile(outputPath);

    const reduction = (((inputSize - info.size) / inputSize) * 100).toFixed(1);
    console.log(
      `[webp] ${spec.key}: ${formatKB(inputSize)} -> ${formatKB(info.size)} (${info.width}x${info.height}, -${reduction}%)`
    );
    processed += 1;

    if (spec.generateOg) {
      const ogBase = sharp(inputPath).rotate().resize({
        width: 1200,
        height: 630,
        fit: 'cover',
        position: 'attention',
      });

      const ogWebpPath = path.join(OUT_PUBLIC_DIR, 'og-croll-sport.webp');
      const ogJpgPath = path.join(OUT_PUBLIC_DIR, 'og-croll-sport.jpg');

      const ogWebpInfo = await ogBase
        .clone()
        .webp({ quality: 82, effort: 6, smartSubsample: true })
        .toFile(ogWebpPath);

      const ogJpgInfo = await ogBase
        .clone()
        .jpeg({ quality: 82, progressive: true, mozjpeg: true })
        .toFile(ogJpgPath);

      console.log(
        `[og]   og-croll-sport.webp: ${formatKB(ogWebpInfo.size)} (1200x630)`
      );
      console.log(
        `[og]   og-croll-sport.jpg:  ${formatKB(ogJpgInfo.size)} (1200x630)`
      );
    }
  }

  if (processed === 0) {
    console.error('No images were optimized. Place source files in raw-assets/ or pass key=path arguments.');
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
