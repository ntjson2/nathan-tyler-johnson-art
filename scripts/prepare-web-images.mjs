#!/usr/bin/env node
/**
 * Prepares photographs of artwork for the website.
 *
 *   npm run web-images -- "C:\path\to\folder"
 *   npm run web-images -- "C:\path\to\folder" --dry
 *   npm run web-images -- "C:\path\to\folder" --name hollow-ridge
 *   npm run web-images -- "C:\path\to\folder" --max 2400 --quality 88 --out public/images/work
 *
 * Each image is auto-rotated from its EXIF orientation, scaled down to fit inside a
 * --max box (never enlarged), encoded as a mozjpeg JPEG that is retried at lower
 * quality until it fits under 500 KB, renamed to lowercase-with-dashes, and written to
 * public/images/work. Duplicate names get -2, -3, ... The printed `aspect` value is what
 * belongs in src/content/artworks.json.
 *
 * sharp ships with Next.js; there is nothing to install.
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error(
    "\n  This helper resizes images with sharp, which ships with Next.js.\n  Run  npm install  and try again.\n"
  );
  process.exit(1);
}

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const DEFAULT_OUT = join(root, "public", "images", "work");
const MAX_BYTES = 500 * 1024;
const FLOOR_QUALITY = 70;
const ACCEPTED = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);

const USAGE = `
Usage: npm run web-images -- "<folder or file>" [options]

  --out <dir>       Where finished images go (default: public/images/work)
  --max <px>        Longest side in pixels, never enlarges (default: 2000)
  --quality <1-100> Starting JPEG quality; lowered automatically to stay under 500 KB (default: 85)
  --name <slug>     Name for a single file, e.g. --name hollow-ridge
  --dry             Preview sizes and names without writing anything
  -h, --help        Show this text

Examples:
  npm run web-images -- "C:\\Users\\Lenovo\\Desktop\\art-import"
  npm run web-images -- "C:\\...\\IMG_0042.JPG" --name hollow-ridge
`;

/** Common print and photo shapes, so the suggestion reads the way artists say it. */
const COMMON_RATIOS = [
  [1, 1],
  [4, 5],
  [3, 4],
  [2, 3],
  [5, 7],
  [11, 15],
  [4, 3],
  [3, 2],
  [5, 4],
  [7, 5],
  [16, 9],
  [9, 16],
  [2, 1],
  [1, 2],
];

function parseArgs(argv) {
  const options = {
    input: null,
    out: DEFAULT_OUT,
    max: 2000,
    quality: 85,
    name: null,
    dry: false,
    help: false,
  };
  const positional = [];

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--dry" || arg === "-n") options.dry = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else if (arg === "--out") options.out = resolve(process.cwd(), argv[++index] ?? "");
    else if (arg === "--max") options.max = Number(argv[++index]);
    else if (arg === "--quality") options.quality = Number(argv[++index]);
    else if (arg === "--name") options.name = argv[++index] ?? null;
    else if (arg.startsWith("-")) throw new Error(`Unknown option: ${arg}`);
    else positional.push(arg);
  }

  options.input = positional[0] ?? null;
  if (positional.length > 1) {
    throw new Error("Pass one folder at a time (or use --name for a single file).");
  }
  if (options.input && (!Number.isFinite(options.max) || options.max < 200)) {
    throw new Error("--max must be a number of pixels, 200 or greater.");
  }
  if (options.input && (!Number.isFinite(options.quality) || options.quality < 1 || options.quality > 100)) {
    throw new Error("--quality must be between 1 and 100.");
  }
  return options;
}

/** "IMG 0042 Final.JPG" -> "img-0042-final" */
function toSlug(value) {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "image";
}

function greatestCommonDivisor(a, b) {
  return b === 0 ? a : greatestCommonDivisor(b, a % b);
}

/** Suggests the `aspect` string for the catalog, snapped to a familiar paper shape. */
function aspectFor(width, height) {
  const ratio = width / height;
  let best = null;
  for (const [w, h] of COMMON_RATIOS) {
    const target = w / h;
    const error = Math.abs(ratio - target) / target;
    if (!best || error < best.error) best = { label: `${w} / ${h}`, error };
  }
  if (best.error <= 0.01) return `${best.label}  (${ratio.toFixed(3)})`;
  const divisor = greatestCommonDivisor(width, height);
  return `${width / divisor} / ${height / divisor}  (${ratio.toFixed(3)})`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function collectInputs(input) {
  const info = await stat(input);
  if (!info.isDirectory()) {
    if (!ACCEPTED.has(extname(input).toLowerCase())) {
      throw new Error(`${basename(input)} is not a JPG, PNG, WebP or TIFF file.`);
    }
    return [input];
  }
  const entries = await readdir(input, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && ACCEPTED.has(extname(entry.name).toLowerCase()))
    .map((entry) => join(input, entry.name))
    .sort((left, right) => left.localeCompare(right));
}

async function existingNames(directory) {
  try {
    const entries = await readdir(directory);
    return new Set(entries.map((entry) => basename(entry, extname(entry)).toLowerCase()));
  } catch {
    return new Set();
  }
}

/** Encodes one file, lowering quality until it fits the size budget. */
async function encode(file, options) {
  const pipeline = sharp(file, { failOn: "none" }).rotate();
  const metadata = await pipeline.metadata();
  const swapped = (metadata.orientation ?? 1) >= 5;
  const sourceWidth = swapped ? metadata.height : metadata.width;
  const sourceHeight = swapped ? metadata.width : metadata.height;

  let quality = options.quality;
  let attempt;
  for (;;) {
    attempt = await pipeline
      .clone()
      .resize({
        width: options.max,
        height: options.max,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toBuffer({ resolveWithObject: true });
    if (attempt.info.size <= MAX_BYTES || quality <= FLOOR_QUALITY) break;
    quality = Math.max(FLOOR_QUALITY, quality - 6);
  }

  return {
    sourceWidth,
    sourceHeight,
    data: attempt.data,
    info: attempt.info,
    quality,
    overBudget: attempt.info.size > MAX_BYTES,
  };
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`\n  ${error.message}\n${USAGE}`);
    process.exit(1);
  }

  if (options.help) {
    console.log(USAGE);
    return;
  }
  if (!options.input) {
    console.error(USAGE);
    process.exit(1);
  }

  const inputPath = resolve(process.cwd(), options.input);
  let files;
  try {
    files = await collectInputs(inputPath);
  } catch (error) {
    const message =
      error.code === "ENOENT"
        ? `Nothing at ${inputPath} — check the folder path and the quotes around it.`
        : error.message;
    console.error(`\n  ${message}\n`);
    process.exit(1);
  }

  if (files.length === 0) {
    console.error(`\n  No JPG, PNG, WebP or TIFF files in ${inputPath}\n`);
    process.exit(1);
  }
  if (options.name && files.length > 1) {
    console.error(`\n  --name works on a single file; ${files.length} were found.\n`);
    process.exit(1);
  }

  if (!options.dry) await mkdir(options.out, { recursive: true });
  const used = await existingNames(options.out);

  const allocate = (base) => {
    if (!used.has(base)) {
      used.add(base);
      return base;
    }
    let counter = 2;
    while (used.has(`${base}-${counter}`)) counter += 1;
    const slug = `${base}-${counter}`;
    used.add(slug);
    return slug;
  };

  const relativeOut = options.out.startsWith(root)
    ? options.out.slice(root.length + 1).replace(/[\\/]+$/, "")
    : options.out;
  const publicDir = join(root, "public");
  const urlPrefix = options.out.toLowerCase().startsWith(publicDir.toLowerCase())
    ? options.out
        .slice(publicDir.length)
        .replace(/\\/g, "/")
        .replace(/\/+$/, "")
    : null;

  console.log(
    `\n  ${options.dry ? "Preview" : "Preparing"} ${files.length} image${files.length === 1 ? "" : "s"} -> ${relativeOut}\n`
  );

  let written = 0;
  let bytes = 0;
  const rows = [];

  for (const [index, file] of files.entries()) {
    const label = `[${index + 1}/${files.length}]`.padEnd(7);
    try {
      const slug = allocate(options.name ?? toSlug(basename(file, extname(file))));
      const { sourceWidth, sourceHeight, data, info, quality, overBudget } = await encode(file, options);
      const name = `${slug}.jpg`;
      const sourceSize = (await stat(file)).size;
      bytes += info.size;
      written += 1;
      rows.push({ slug, label: aspectFor(info.width, info.height) });

      const notes = [];
      if (sourceWidth <= options.max) notes.push("already small");
      if (overBudget) notes.push("still over 500 KB — try --max 1600");
      const note = notes.length > 0 ? `  (${notes.join("; ")})` : "";
      console.log(
        `  ${label}${basename(file)} -> ${name}  ${sourceWidth}x${sourceHeight} -> ${info.width}x${info.height}  ${formatBytes(sourceSize)} -> ${formatBytes(info.size)}  q${quality}${note}`
      );

      if (!options.dry) await writeFile(join(options.out, name), data);
    } catch (error) {
      console.error(`  ${label}${basename(file)}  FAILED: ${error.message}`);
    }
  }

  console.log("");
  for (const row of rows) {
    console.log(`  aspect for ${row.slug.padEnd(26)} "${row.label}"`);
  }

  console.log(
    `\n  ${options.dry ? "Would write" : "Wrote"} ${written} image${written === 1 ? "" : "s"} (${formatBytes(bytes)} total)`
  );
  if (urlPrefix) {
    console.log(`  In src/content/artworks.json use:  "url": "${urlPrefix}/<name>.jpg"`);
  }
  if (options.dry) console.log("  Dry run — nothing was written.");
  console.log("  Next: paste the aspect values into the catalog, then run  npm test\n");
}

await main();
