#!/usr/bin/env node
/**
 * Generates the placeholder artwork referenced by src/content/artworks.json.
 *
 *   node scripts/generate-placeholders.mjs
 *
 * Real photography replaces these files one-for-one: keep the same URL in the
 * catalog and drop a .jpg/.webp next to it, or rewrite the `images[].url` values.
 * The SVGs are deliberately abstract — they read as tonal studies rather than
 * fake artwork — so the layout can be judged before the photo set exists.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const contentPath = join(root, "src", "content", "artworks.json");

const PALETTE = {
  paper: "#f5f2ec",
  paperDeep: "#eae3d6",
  line: "#d8d1c2",
  ink: "#17140f",
  inkSoft: "#423c33",
  graphite: "#6f6a61",
  mahogany: "#6b2b1e",
  mahoganyDeep: "#46190f",
  glass: "#3d6a61",
  glassAmber: "#a8762c",
};

/** Deterministic 0..1 pseudo-random from a string, so reruns are stable. */
function seeded(seed) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return ((hash >>> 0) % 10000) / 10000;
  };
}

function parseAspect(aspect) {
  const match = /^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(aspect ?? "");
  if (!match) return { width: 1200, height: 1500 };
  const ratio = Number(match[1]) / Number(match[2]);
  return { width: 1200, height: Math.round(1200 / ratio) };
}

/** Mid-grey hatch bands under a soft ellipse: reads as a tonal drawing. */
function graphiteScene(rand, width, height) {
  const bands = [];
  const count = 9 + Math.floor(rand() * 5);
  for (let index = 0; index < count; index += 1) {
    const y = (height / (count + 1)) * (index + 1) + (rand() - 0.5) * 40;
    const opacity = (0.05 + rand() * 0.16).toFixed(3);
    bands.push(
      `<rect x="${(rand() * 60).toFixed(0)}" y="${y.toFixed(0)}" width="${(
        width - rand() * 220
      ).toFixed(0)}" height="${(6 + rand() * 26).toFixed(0)}" fill="${
        PALETTE.inkSoft
      }" opacity="${opacity}"/>`,
    );
  }
  const ellipseX = width * (0.34 + rand() * 0.3);
  const ellipseY = height * (0.42 + rand() * 0.2);
  return `
  <rect width="${width}" height="${height}" fill="${PALETTE.paper}"/>
  ${bands.join("")}
  <ellipse cx="${ellipseX.toFixed(0)}" cy="${ellipseY.toFixed(0)}" rx="${(
    width * 0.24
  ).toFixed(0)}" ry="${(height * 0.26).toFixed(
    0,
  )}" fill="${PALETTE.graphite}" opacity="0.16"/>
  <ellipse cx="${ellipseX.toFixed(0)}" cy="${ellipseY.toFixed(0)}" rx="${(
    width * 0.15
  ).toFixed(0)}" ry="${(height * 0.17).toFixed(
    0,
  )}" fill="${PALETTE.paper}" opacity="0.7"/>`;
}

/** A thrown vessel on a warm ground. */
function ceramicScene(rand, width, height) {
  const cx = width / 2;
  const rimY = height * (0.22 + rand() * 0.06);
  const bellyY = height * 0.62;
  const bodyWidth = width * (0.22 + rand() * 0.1);
  const glaze = rand() > 0.5 ? PALETTE.glass : PALETTE.mahogany;
  const body =
    `M ${cx - bodyWidth} ${rimY} C ${cx - bodyWidth * 1.35} ${bellyY - 120}, ` +
    `${cx - bodyWidth * 1.1} ${bellyY + 120}, ${cx} ${height * 0.86} ` +
    `C ${cx + bodyWidth * 1.1} ${bellyY + 120}, ${cx + bodyWidth * 1.35} ${
      bellyY - 120
    }, ${cx + bodyWidth} ${rimY} Z`;
  const rimRy = (bodyWidth * 0.22).toFixed(0);
  return `
  <rect width="${width}" height="${height}" fill="${PALETTE.paperDeep}"/>
  <rect x="0" y="${(height * 0.74).toFixed(0)}" width="${width}" height="${(
    height * 0.26
  ).toFixed(0)}" fill="${PALETTE.paper}" opacity="0.85"/>
  <path d="${body}" fill="${PALETTE.ink}" opacity="0.86"/>
  <path d="${body}" fill="${glaze}" opacity="0.28"/>
  <ellipse cx="${cx}" cy="${rimY}" rx="${bodyWidth.toFixed(
    0,
  )}" ry="${rimRy}" fill="${PALETTE.paperDeep}"/>
  <ellipse cx="${cx}" cy="${rimY}" rx="${bodyWidth.toFixed(
    0,
  )}" ry="${rimRy}" fill="none" stroke="${
    PALETTE.inkSoft
  }" stroke-width="6" opacity="0.5"/>
  <ellipse cx="${(cx - bodyWidth * 0.35).toFixed(0)}" cy="${(
    height * 0.5
  ).toFixed(0)}" rx="${(bodyWidth * 0.18).toFixed(0)}" ry="${(
    bodyWidth * 0.5
  ).toFixed(0)}" fill="${PALETTE.paper}" opacity="0.12"/>`;
}

/** Mahogany shelf slabs catching a glass edge. */
function furnitureScene(rand, width, height) {
  const shelves = [];
  const count = 2 + Math.floor(rand() * 3);
  for (let index = 0; index < count; index += 1) {
    const y = height * (0.24 + index * (0.5 / count));
    const thickness = 26 + rand() * 18;
    const inset = width * (0.12 + rand() * 0.08);
    const span = width - inset * 2;
    shelves.push(`
    <rect x="${inset.toFixed(0)}" y="${y.toFixed(0)}" width="${span.toFixed(
      0,
    )}" height="${thickness.toFixed(0)}" fill="${PALETTE.mahogany}"/>
    <rect x="${inset.toFixed(0)}" y="${(y + thickness * 0.55).toFixed(
      0,
    )}" width="${span.toFixed(0)}" height="${(thickness * 0.45).toFixed(
      0,
    )}" fill="${PALETTE.glassAmber}" opacity="${(0.55 + rand() * 0.3).toFixed(
      2,
    )}"/>`);
  }
  return `
  <rect width="${width}" height="${height}" fill="${PALETTE.paperDeep}"/>
  <rect width="${width}" height="${height}" fill="${
    PALETTE.mahoganyDeep
  }" opacity="0.14"/>
  ${shelves.join("")}
  <rect x="${(width * 0.2).toFixed(0)}" y="${(
    height * 0.16
  ).toFixed(0)}" width="${(width * 0.6).toFixed(0)}" height="${(
    height * 0.62
  ).toFixed(0)}" fill="none" stroke="${PALETTE.line}" stroke-width="3"/>`;
}

/** Dark gallery wall — used for video stills and on-chain works. */
function darkScene(rand, width, height, withPlayIcon) {
  const streaks = [];
  for (let index = 0; index < 5; index += 1) {
    streaks.push(
      `<rect x="0" y="${(height * (0.15 + index * 0.15)).toFixed(
        0,
      )}" width="${width}" height="${(2 + rand() * 5).toFixed(0)}" fill="${
        PALETTE.glassAmber
      }" opacity="${(0.1 + rand() * 0.2).toFixed(2)}"/>`,
    );
  }
  const radius = width * 0.07;
  const play = withPlayIcon
    ? `
  <circle cx="${width / 2}" cy="${height / 2}" r="${radius.toFixed(
    0,
  )}" fill="none" stroke="${PALETTE.paper}" stroke-width="4" opacity="0.8"/>
  <path d="M ${(width / 2 - radius * 0.3).toFixed(0)} ${(
    height / 2 - radius * 0.5
  ).toFixed(0)} L ${(width / 2 + radius * 0.6).toFixed(0)} ${
    height / 2
  } L ${(width / 2 - radius * 0.3).toFixed(0)} ${(
    height / 2 + radius * 0.5
  ).toFixed(0)} Z" fill="${PALETTE.paper}" opacity="0.8"/>`
    : "";
  return `
  <rect width="${width}" height="${height}" fill="${PALETTE.ink}"/>
  ${streaks.join("")}
  <ellipse cx="${(width * 0.62).toFixed(0)}" cy="${(
    height * 0.38
  ).toFixed(0)}" rx="${(width * 0.28).toFixed(0)}" ry="${(
    height * 0.3
  ).toFixed(0)}" fill="${PALETTE.glass}" opacity="0.35"/>
  <ellipse cx="${(width * 0.36).toFixed(0)}" cy="${(
    height * 0.62
  ).toFixed(0)}" rx="${(width * 0.22).toFixed(0)}" ry="${(
    height * 0.24
  ).toFixed(0)}" fill="${PALETTE.mahogany}" opacity="0.4"/>${play}`;
}

function buildSvg(artwork, index, width, height) {
  const rand = seeded(`${artwork.slug}-${index}`);
  let scene;
  switch (artwork.category) {
    case "pencil":
      scene = graphiteScene(rand, width, height);
      break;
    case "ceramic":
      scene = ceramicScene(rand, width, height);
      break;
    case "wood-glass":
    case "furniture":
      scene = furnitureScene(rand, width, height);
      break;
    case "video":
      scene = darkScene(rand, width, height, true);
      break;
    case "nft":
    default:
      scene = darkScene(rand, width, height, false);
      break;
  }

  const title = String(artwork.title ?? "Artwork").replace(/[<>&]/g, "");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Placeholder image for ${title}">
  <title>${title} — placeholder</title>${scene}
  <rect x="0.5" y="0.5" width="${width - 1}" height="${
    height - 1
  }" fill="none" stroke="${PALETTE.line}" stroke-width="1" opacity="0.6"/>
</svg>
`;
}

async function main() {
  const raw = await readFile(contentPath, "utf8");
  const artworks = JSON.parse(raw);

  let written = 0;
  for (const artwork of artworks) {
    const { width, height } = parseAspect(artwork.aspect);
    const urls = (artwork.images ?? []).map((image) => image.url);
    for (const [index, url] of urls.entries()) {
      if (!url.startsWith("/images/placeholder/")) continue;
      const target = join(root, "public", url.replace(/^\//, ""));
      if (!target.startsWith(join(root, "public"))) {
        throw new Error(`Refusing to write outside public/: ${url}`);
      }
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, buildSvg(artwork, index, width, height), "utf8");
      written += 1;
    }
  }

  console.log(
    `[placeholders] wrote ${written} file(s) to public/images/placeholder/`,
  );
}

main().catch((error) => {
  console.error("[placeholders] failed", error);
  process.exitCode = 1;
});
