// KAIJA_TOON closed-set ID tables — mirrors .claude/skills/kaija-toon-asset-id.
// Do not invent new IDs here; this must stay in sync with the skill doc + xlsx ledger.
window.KAIJA_META = (function () {
  var CHAR = {
    CH01: { name: "화자 남", tts: "VO_MALE_01", pitch: 0.9, rate: 1.0 },
    CH02: { name: "화자 여", tts: "VO_FEMALE_01", pitch: 1.05, rate: 1.0 },
    CH03: { name: "시어머니", tts: "VO_FEMALE_02", pitch: 1.15, rate: 1.02 },
    CH04: { name: "어리버리 남편", tts: "VO_MALE_02", pitch: 1.0, rate: 0.95 },
    CH05: { name: "직장상사 남", tts: "VO_MALE_03", pitch: 0.85, rate: 1.05 },
    CH06: { name: "공통 여자", tts: "VO_FEMALE_04", pitch: 1.0, rate: 1.0 },
    CH07: { name: "공통 남자", tts: "VO_MALE_05", pitch: 0.95, rate: 1.0 },
    CH08: { name: "시아버지", tts: "VO_MALE_04", pitch: 0.8, rate: 0.92 },
    CH09: { name: "친정엄마", tts: "VO_FEMALE_03", pitch: 1.08, rate: 0.98 }
  };
  var EMO = {
    E00_DEFAULT: "기본", E01_BRIGHT: "밝은", E02_NEUTRAL: "무표정", E03_SMIRK: "쓴웃음",
    E04_ANGRY: "화남", E05_GLOOMY: "우울", E06_TEARS: "눈물", E07_ABSURD: "황당", E08_EMBARRASSED: "민망",
    E09_HEADACHE: "골치", E10_BLANK: "무념무상", E11_DRUNK: "술취함", E12_LAUGH: "폭소"
  };
  var BG = {
    BG01: { name: "자택 거실", cat: "가정" }, BG02: { name: "카페 내부", cat: "일상" },
    BG03: { name: "시댁 거실", cat: "가정" }, BG04: { name: "침실", cat: "가정" },
    BG05: { name: "주방(자택)", cat: "가정" }, BG06: { name: "회사 사무실", cat: "직장" },
    BG07: { name: "회의실", cat: "직장" }, BG08: { name: "지하철역/전철 내부", cat: "이동" },
    BG09: { name: "거리(야외, 낮)", cat: "이동" }, BG10: { name: "거리(야외, 밤)", cat: "이동" },
    BG11: { name: "병원/산부인과", cat: "일상" }, BG12: { name: "친정집 거실", cat: "가정" },
    BG13: { name: "결혼식장/예식장", cat: "이벤트" }, BG14: { name: "식당/레스토랑", cat: "일상" },
    BG15: { name: "편의점", cat: "일상" }, BG16: { name: "자동차 내부", cat: "이동" },
    BG17: { name: "놀이터/공원", cat: "일상" }, BG18: { name: "학교/어린이집", cat: "일상" },
    BG19: { name: "엘리베이터/복도", cat: "가정·직장 공용" }, BG20: { name: "화장실", cat: "가정·직장 공용" }
  };
  var BUBBLE = { BB01_BASIC: "일반", BB02_THOUGHT: "속마음", BB03_NARRATION: "나레이션", BB04_IMPACT: "효과음" };
  var CAT_COLOR = { "가정": "#F0BFA0", "일상": "#F4C9B4", "직장": "#F6DDA8", "이동": "#C6E7CE", "이벤트": "#F3B9C9", "가정·직장 공용": "#DCCBEF" };
  var ANGLE_ID = "ANGLE_FIXED";

  // BG_CROP_ID: horizontal crop window into ONE wide (landscape) background asset per BG_ID.
  // The rendering engine never needs a separate image per angle — object-position on the
  // same <img> picks left/center/right third of the source, so this is purely a framing choice.
  var BG_CROP = {
    CROP_LEFT: { name: "좌측", position: "0% 50%" },
    CROP_CENTER: { name: "중앙", position: "50% 50%" },
    CROP_RIGHT: { name: "우측", position: "100% 50%" }
  };

  function charAssetPath(charId, emoId) {
    return "/assets/characters/" + charId + "_" + emoId + ".png";
  }
  function bgAssetPath(bgId) {
    return "/assets/backgrounds/" + bgId + ".png";
  }

  return {
    CHAR: CHAR, EMO: EMO, BG: BG, BUBBLE: BUBBLE, BG_CROP: BG_CROP, CAT_COLOR: CAT_COLOR, ANGLE_ID: ANGLE_ID,
    charAssetPath: charAssetPath, bgAssetPath: bgAssetPath
  };
})();
