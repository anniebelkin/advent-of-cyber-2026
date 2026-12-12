/*
 * Advent of Cyber 2026 — the cabin and its writeups.
 * js/content.js loads rooms.json and the writeups, then js/i18n.js, js/markdown.js and the files of js/app/, in this order:
 *   core           room data, settings, texts helper, team colors, the clickable layer, language flags
 *   sound          recorded loops, the music player, small synthesised sound effects
 *   state          drawing the current state: hard-room candles, dreidel, sync(), light/dark theme
 *   snow           snow behind the glass, twinkling lights, toast
 *   tooltips       room links ("click again to open"), hover tips, the Discord card
 *   writeup-build  opening rooms, the writeup's icons and layout
 *   writeup-parts  card stacks, hints, the "Answers only" filter, tables, images, lightbox
 *   writeup-video  writeup videos (remembered position, dimming, YouTube / Vimeo / mp4)
 *   writeup-open   the ☰ jump menu, opening and closing the writeup sheet
 *   open-fx        opening effects (frost / warm glow)
 *   dreidel        the 3D dreidel
 *   panels         page language, ⚙ Settings and Music & sound panels
 *   cabin          window, quests, wind, cat, fireplace, music buttons
 *   scroll         sideways exploration (swipe, arrows, drag)
 *   fit            fitting to the screen, hover hints, resize cover
 *   start          start-up, once everything is loaded
 * The files are plain scripts that share their top-level names (no modules: the page also works from a simple file server).
 * Room links: each room's TryHackMe "link" in content/rooms.json.
 */
/* room data comes from content/rooms.json + content/writeups (see js/content.js). state: 0 locked · 1 out (no writeup yet) · 2 published */
const NAMES = CONTENT.aoc.map((r) => r.title),
  HN = CONTENT.hard.map((r) => r.title),
  H = CONTENT.hard.map((r) => r.state);
const ORN = [
  [1072, 639, "#148eeb", 17.0],
  [1237, 641, "#44eb8c", 18.5],
  [1009, 595, "#eb1000", 14.0],
  [1136, 598, "#eb0000", 18.5],
  [1327, 599, "#1a60eb", 18.0],
  [1073, 516, "#a605eb", 16.0],
  [1195, 565, "#eb78c5", 15.5],
  [1257, 539, "#eb5e00", 19.5],
  [1322, 481, "#eb0066", 17],
  [1072, 447, "#eb6703", 13.5],
  [1184, 461, "#eb8500", 16.5],
  [1250, 427, "#ebb096", 17.0],
  [1100, 364, "#eb1800", 13],
  [1185, 382, "#83eb78", 17.0],
  [1299, 376, "#68deeb", 16.5],
  [1119, 301, "#eb8492", 15.5],
  [1174, 284, "#eb0b03", 17.0],
  [1239, 317, "#e537eb", 15.5],
  [1304, 285, "#eb570d", 15.5],
  [1142, 235, "#eb7d00", 11.5],
  [1219, 222, "#eb8919", 10.5],
  [1269, 225, "#eb1741", 12.5],
  [1180, 197, "#eb2012", 13.0],
  [1240, 181.7, "#65ebe7", 14.5],
];
const STAR = [1204, 88];
const CANH = [1, 2, 3, 4, 0, 5, 6, 7, 8]; /* candle (left→right) → hard-room index: the shamash in the middle is Hard 1 */
const CAN = [
  [225, 427.5, 472.5],
  [239.5, 429.5, 472.5],
  [254.75, 430, 472.5],
  [269, 431, 473],
  [285.75, 422.5, 466],
  [300.75, 431, 474],
  [314, 433, 475],
  [327.5, 434.5, 476],
  [340, 435.5, 476],
];
const BULBS = [
  [1220.5, 163.8],
  [1199.1, 164.9],
  [1213.1, 173.0],
  [1202.7, 181.9],
  [1158.0, 196.5],
  [1259.5, 198.0],
  [1161.5, 206.0],
  [1238.0, 207.5],
  [1168.0, 215.0],
  [1174.2, 225.0],
  [1178.9, 233.7],
  [1197.6, 231.9],
  [1186.5, 239.6],
  [1194.7, 249.4],
  [1266.5, 250.7],
  [1204.0, 255.2],
  [1257.1, 255.1],
  [1216.9, 258.1],
  [1240.4, 259.1],
  [1250.0, 257.5],
  [1225.0, 260.0],
  [1273.5, 260.5],
  [1139.5, 287.5],
  [1268.2, 288.5],
  [1290.5, 304.5],
  [1145.3, 308.0],
  [1152.9, 316.3],
  [1289.0, 316.1],
  [1300.5, 315.5],
  [1160.8, 323.7],
  [1137.0, 329.5],
  [1170.1, 330.3],
  [1285.2, 329.5],
  [1186.6, 334.1],
  [1304.5, 333.5],
  [1194.9, 339.4],
  [1280.5, 338.5],
  [1204.6, 348.4],
  [1276.0, 348.6],
  [1217.5, 353.0],
  [1268.5, 358.8],
  [1228.0, 358.5],
  [1240.2, 363.0],
  [1258.3, 366.7],
  [1271.2, 370.3],
  [1248.9, 370.9],
  [1242.5, 376.0],
  [1230.0, 379.8],
  [1104.6, 388.4],
  [1209.9, 388.1],
  [1221.0, 387.5],
  [1341.0, 391.9],
  [1115.0, 395.2],
  [1124.4, 399.1],
  [1142.5, 401.2],
  [1155.5, 401.0],
  [1168.0, 399.9],
  [1134.2, 401.5],
  [1344.4, 400.9],
  [1092.1, 409.9],
  [1344.6, 410.2],
  [1090.1, 417.1],
  [1338.9, 420.1],
  [1335.0, 426.5],
  [1329.5, 431.5],
  [1311.1, 439.1],
  [1205.8, 440.5],
  [1297.4, 464.4],
  [1286.5, 470.5],
  [1082.5, 473.5],
  [1140.4, 474.4],
  [1274.1, 478.9],
  [1154.8, 482.0],
  [1263.4, 484.1],
  [1166.6, 487.1],
  [1251.7, 490.5],
  [1177.7, 493.1],
  [1191.0, 496.8],
  [1238.0, 498.6],
  [1204.6, 501.5],
  [1219.2, 507.6],
  [1232.4, 506.4],
  [1209.0, 515.8],
  [1165.2, 529.7],
  [1287.8, 530.9],
  [1152.0, 532.9],
  [1140.4, 535.1],
  [1310.6, 537.9],
  [1325.8, 540.0],
  [1350.7, 544.0],
  [1338.2, 545.8],
  [1034.6, 550.3],
  [1129.9, 555.4],
  [1059.5, 555.0],
  [1029.5, 558.7],
  [1047.5, 560.5],
  [1119.3, 558.8],
  [1030.3, 568.3],
  [1106.1, 568.1],
  [1041.7, 571.8],
  [1093.5, 573.2],
  [1277.0, 573.5],
  [1077.0, 575.5],
  [1054.6, 577.6],
  [1067.5, 576.5],
  [1063.0, 608.0],
  [1369.0, 610.5],
  [1089.0, 614.5],
  [1225.8, 614.1],
  [1362.6, 616.6],
  [1261.9, 619.1],
  [1090.5, 625.5],
  [1205.5, 627.0],
  [1352.0, 626.5],
  [1193.2, 631.8],
  [1049.0, 631.0],
  [1287.5, 631.5],
  [1337.0, 631.9],
  [1101.7, 634.6],
  [1298.0, 636.2],
  [1325.1, 637.0],
  [1177.2, 638.9],
  [1112.5, 641.5],
  [1126.5, 646.0],
  [1156.6, 645.9],
  [1140.1, 648.4],
];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* touch screens (phones, tablets): tap instead of click, no 3D dreidel by default */
const COARSE = matchMedia("(pointer:coarse)").matches;
/* Enter / Space on a focusable element that isn't a real button does what a click does */
const isActKey = (e) => e.key == "Enter" || e.key == " ";
const onActivate = (el, fn) =>
  el.addEventListener("keydown", (e) => {
    if (isActKey(e)) e.preventDefault(), fn(e);
  });
/* phones / tablets / touch screens: no scene zoom, hide the "?" button, tap-to-hover */
const SMALL = () => matchMedia("(max-width:820px),(pointer:coarse)").matches;
const DEF_P = {
  theme: "dark",
  snow: true,
  lights: true,
  music: true,
  muteW: false,
  fire: true,
  anim: !RM, // master switch for motion (snow, twinkles, spinning dreidel, CSS animations…)
  fx: true, // frost / warm glow / zoom when a writeup opens
  d3: !COARSE, // 3D dreidel (WebGL); off = flat picture (off by default on phones)
  sfx: 0.3, // sound-effects volume
  sfxMute: false,
  lang: /^he/i.test(navigator.language || "") ? "he" : "en", // page language
  vmute: true, // the cabin is always silent while a writeup video plays
  vdim: false, // dim the page around a playing writeup video
  wans: false, // writeup "Answers only" checkbox: only the room questions and their answers
};
/* texts: see js/i18n.js */
const T = (k, ...a) => {
    const v = (I18N[P.lang] && I18N[P.lang][k]) ?? I18N.en[k];
    return typeof v == "function" ? v(...a) : v;
  },
  NOANIM = () => RM || !P.anim,
  D3 = () => P.d3 && P.anim; // the 3D dreidel needs WebGL *and* animations on
let panelsBuilt = false;
const S = CONTENT.aoc.map((r) => r.state);
let P = { ...DEF_P },
  $ = (id) => document.getElementById(id),
  vidEl = null; // the writeup video that is playing right now (see "writeup videos")
/* a room's team (rooms.json "team") colors its ornament; rooms without a team are green (the star stays gold) */
const lc = (v) => String(v || "").trim().toLowerCase();
const TEAMC = { blue: "#1a7ceb", red: "#eb1000", purple: "#a605eb" },
  NOTEAM = "#1fb84a",
  /* the painted bauble is recolored in CSS (grayscale → sepia → hue-rotate): the turn, in degrees, that lands on each color */
  TEAMH = { blue: 174, red: -34, purple: 244 },
  NOTEAMH = 99;
/* ---------- build the interactive layer ---------- */
(function () {
  let h = "";
  ORN.forEach(
    ([x, y, , r], i) =>
      (h += `<button class="orn" data-i="${i}" style="--x:${(x / 13.76).toFixed(3)};--y:${(y / 7.68).toFixed(3)};--dm:${((2 * (r - 0.9)) / 13.76).toFixed(3)};--c:${TEAMC[lc((CONTENT.aoc[i] || {}).team)] || NOTEAM};--hr:${TEAMH[lc((CONTENT.aoc[i] || {}).team)] ?? NOTEAMH}"><span class="n">${i}</span></button>`),
  );
  h += `<button class="orn star" data-i="24" style="--x:${(STAR[0] / 13.76).toFixed(3)};--y:${(STAR[1] / 7.68).toFixed(3)};--c:#ffd36b"><i class="g"></i><i class="b"></i><span class="n">24</span></button>`;
  $("orns").innerHTML = h;
  const sk = BULBS.filter((_, i) => innerWidth > 820 || i % 2 == 0);
  window.TWL = sk.map(([x, y], i) => ({ x: x / 1376, y: y / 768, d: 2 + ((i * 37) % 17) / 10, l: (i % 3) * 0.8 + ((i * 13) % 10) / 10 }));
})();
/* ---------- language flags (inline SVG so they look the same everywhere; English = UK, since TryHackMe is a UK company) ---------- */
const FLAG = {
  en: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#c8102e" stroke-width="6"/></svg>',
  he: '<svg viewBox="0 0 66 48" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="66" height="48" fill="#fff"/><rect y="5" width="66" height="6" fill="#0038b8"/><rect y="37" width="66" height="6" fill="#0038b8"/><g fill="none" stroke="#0038b8" stroke-width="1.8"><path d="M33 15L40.8 28.5H25.2Z"/><path d="M33 33L25.2 19.5H40.8Z"/></g></svg>',
};
const LANGS = [
  ["en", "English"],
  ["he", "עברית"],
];
/* one button: shows the current language, one click switches to the other one */
const flagBtns = (on, na = {}) => {
  const o = on == "en" ? "he" : "en",
    n = LANGS.find((x) => x[0] == o)[1];
  return `<button class="flag on${na[o] ? " na" : ""}" data-l="${o}" aria-label="${n}" title="${na[o] ? T("wNA") : n}">${FLAG[on]}</button>`;
};
