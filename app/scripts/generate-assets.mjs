// Generates placeholder art for every CHAR_ID x EMO_ID combo and every BG_ID
// in the kaija-toon-asset-id closed set, so the local app has something to
// render before real assets exist. Filenames follow the convention the
// front-end expects (see public/shared/meta.js): swap files in place, keep names.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const charDir = path.join(__dirname, "..", "public", "assets", "characters");
const bgDir = path.join(__dirname, "..", "public", "assets", "backgrounds");

const CHAR = {
  CH01: { c1: "#8FB7D8", c2: "#5C90BC", label: "MALE LEAD" },
  CH02: { c1: "#F0A9BE", c2: "#DB7B98", label: "FEMALE LEAD" },
  CH03: { c1: "#E3A98F", c2: "#C87C5C", label: "MOTHER-IN-LAW" },
  CH04: { c1: "#C3D19A", c2: "#9BAE68", label: "CLUELESS HUSBAND" },
  CH05: { c1: "#B7A6D9", c2: "#8B76BC", label: "BOSS (M)" },
  CH06: { c1: "#E4C89A", c2: "#C9A268", label: "SUPPORTING (F)" },
  CH07: { c1: "#9ECBD1", c2: "#6BA1A8", label: "SUPPORTING (M)" },
  CH08: { c1: "#BFAE96", c2: "#94806A", label: "FATHER-IN-LAW" },
  CH09: { c1: "#9FCBAE", c2: "#6EA787", label: "MOTHER (OWN)" }
};

const EMO = {
  E00_DEFAULT: { color: "#8B8F98", label: "DEFAULT" },
  E01_BRIGHT: { color: "#D9A441", label: "BRIGHT" },
  E02_NEUTRAL: { color: "#6B7280", label: "NEUTRAL" },
  E03_SMIRK: { color: "#8B6FA8", label: "SMIRK" },
  E04_ANGRY: { color: "#C6493A", label: "ANGRY" },
  E05_GLOOMY: { color: "#4A5568", label: "GLOOMY" },
  E06_TEARS: { color: "#4FA3C7", label: "TEARS" },
  E07_ABSURD: { color: "#D97A3D", label: "ABSURD" },
  E08_EMBARRASSED: { color: "#C77B94", label: "EMBARRASSED" }
};

const BG = {
  BG01: { cat: "가정", label: "HOME LIVING ROOM" }, BG02: { cat: "일상", label: "CAFE INTERIOR" },
  BG03: { cat: "가정", label: "IN-LAWS LIVING ROOM" }, BG04: { cat: "가정", label: "BEDROOM" },
  BG05: { cat: "가정", label: "KITCHEN (HOME)" }, BG06: { cat: "직장", label: "OFFICE" },
  BG07: { cat: "직장", label: "MEETING ROOM" }, BG08: { cat: "이동", label: "SUBWAY" },
  BG09: { cat: "이동", label: "STREET (DAY)" }, BG10: { cat: "이동", label: "STREET (NIGHT)" },
  BG11: { cat: "일상", label: "HOSPITAL" }, BG12: { cat: "가정", label: "PARENTS' HOME" },
  BG13: { cat: "이벤트", label: "WEDDING HALL" }, BG14: { cat: "일상", label: "RESTAURANT" },
  BG15: { cat: "일상", label: "CONVENIENCE STORE" }, BG16: { cat: "이동", label: "CAR INTERIOR" },
  BG17: { cat: "일상", label: "PLAYGROUND / PARK" }, BG18: { cat: "일상", label: "SCHOOL / DAYCARE" },
  BG19: { cat: "가정·직장 공용", label: "ELEVATOR / HALLWAY" }, BG20: { cat: "가정·직장 공용", label: "RESTROOM" }
};

const CAT_COLOR = {
  "가정": "#F0BFA0", "일상": "#F4C9B4", "직장": "#F6DDA8",
  "이동": "#C6E7CE", "이벤트": "#F3B9C9", "가정·직장 공용": "#DCCBEF"
};
const CAT_LABEL = {
  "가정": "HOME", "일상": "DAILY", "직장": "WORK", "이동": "TRANSIT", "이벤트": "EVENT", "가정·직장 공용": "SHARED"
};

function charSvg(charId, ch, emoId, emo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="960" viewBox="0 0 640 960">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${ch.c1}"/>
        <stop offset="1" stop-color="${ch.c2}"/>
      </linearGradient>
    </defs>
    <circle cx="320" cy="255" r="150" fill="url(#g)"/>
    <path d="M 128 960 L 128 555 Q 128 392 320 392 Q 512 392 512 555 L 512 960 Z" fill="url(#g)"/>
    <circle cx="462" cy="150" r="32" fill="${emo.color}"/>
    <text x="320" y="705" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="rgba(255,255,255,0.88)" text-anchor="middle">${charId}</text>
    <text x="320" y="740" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="1" fill="rgba(255,255,255,0.72)" text-anchor="middle">${ch.label}</text>
    <text x="320" y="775" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="rgba(255,255,255,0.66)" text-anchor="middle">${emoId}</text>
    <text x="320" y="798" font-family="Arial, Helvetica, sans-serif" font-size="12" letter-spacing="2" fill="rgba(255,255,255,0.55)" text-anchor="middle">${emo.label}</text>
    <text x="320" y="928" font-family="Arial, Helvetica, sans-serif" font-size="11" letter-spacing="2" fill="rgba(255,255,255,0.4)" text-anchor="middle">DUMMY PLACEHOLDER — REPLACE ME</text>
  </svg>`;
}

function bgSvgTemplate(bgId, catColor, label, catLabel) {
  // Wide (landscape) canvas: the viewer shows only a portrait-cropped window of this image,
  // picked via BG_CROP_ID (left/center/right third) — see public/shared/meta.js BG_CROP.
  var w = 1920, h = 1080, third = w / 3;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="${catColor}"/>
    <rect x="0" y="0" width="${third}" height="${h}" fill="rgba(0,0,0,0.06)"/>
    <rect x="${third * 2}" y="0" width="${third}" height="${h}" fill="rgba(0,0,0,0.06)"/>
    <line x1="${third}" y1="0" x2="${third}" y2="${h}" stroke="rgba(0,0,0,0.14)" stroke-width="2" stroke-dasharray="10 8"/>
    <line x1="${third * 2}" y1="0" x2="${third * 2}" y2="${h}" stroke="rgba(0,0,0,0.14)" stroke-width="2" stroke-dasharray="10 8"/>
    <text x="${third * 0.5}" y="${h / 2}" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" letter-spacing="2" fill="rgba(0,0,0,0.3)" text-anchor="middle">LEFT</text>
    <text x="${third * 2.5}" y="${h / 2}" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" letter-spacing="2" fill="rgba(0,0,0,0.3)" text-anchor="middle">RIGHT</text>
    <text x="${w / 2}" y="${h / 2 - 40}" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" fill="rgba(0,0,0,0.18)" text-anchor="middle">${bgId}</text>
    <text x="${w / 2}" y="${h / 2 + 16}" font-family="Arial, Helvetica, sans-serif" font-size="26" letter-spacing="1.5" fill="rgba(0,0,0,0.34)" text-anchor="middle">${label}</text>
    <text x="${w / 2}" y="${h / 2 + 50}" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="3" fill="rgba(0,0,0,0.26)" text-anchor="middle">${catLabel} · CENTER</text>
    <text x="${w / 2}" y="${h - 40}" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="2" fill="rgba(0,0,0,0.22)" text-anchor="middle">DUMMY WIDE BACKGROUND — REPLACE ME</text>
  </svg>`;
}

async function main() {
  await fs.mkdir(charDir, { recursive: true });
  await fs.mkdir(bgDir, { recursive: true });

  let count = 0;
  for (const charId of Object.keys(CHAR)) {
    for (const emoId of Object.keys(EMO)) {
      const svg = charSvg(charId, CHAR[charId], emoId, EMO[emoId]);
      const out = path.join(charDir, `${charId}_${emoId}.png`);
      await sharp(Buffer.from(svg)).png().toFile(out);
      count++;
    }
  }
  console.log(`캐릭터 더미 이미지 ${count}개 생성 (CHAR_ID x EMO_ID, ANGLE_FIXED)`);

  let bgCount = 0;
  for (const bgId of Object.keys(BG)) {
    const { cat, label } = BG[bgId];
    const svg = bgSvgTemplate(bgId, CAT_COLOR[cat], label, CAT_LABEL[cat]);
    const out = path.join(bgDir, `${bgId}.png`);
    await sharp(Buffer.from(svg)).png().toFile(out);
    bgCount++;
  }
  console.log(`배경 더미 이미지 ${bgCount}개 생성 (BG_ID)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
