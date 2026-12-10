/*
 * Advent of Cyber 2026 — cabin writeups prototype
 * Sections (search for the "----------" banners): build interactive layer · sound & music player · snow ·
 * twinkle lights · writeups (modal + opening effects) · 3D dreidel · prototype controls · window/cat/fire ·
 * sideways scrolling & touch helpers.
 * Room links: fill ROOM_URLS (e / h) below to send each room to its own TryHackMe page.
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
  d3: !matchMedia("(pointer:coarse)").matches, // 3D dreidel (WebGL); off = flat picture (off by default on phones)
  sfx: 0.3, // sound-effects volume
  sfxMute: false,
  lang: /^he/i.test(navigator.language || "") ? "he" : "en", // page language
  vmute: true, // the cabin is always silent while a writeup video plays
  vdim: true, // dim the page around a playing writeup video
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
/* ---------- sound: recorded loops via <audio>, small synthesised UI sounds via WebAudio ---------- */
const AU = { ctx: null };
const TR = [
  ["Hanukkah Klezmer Celebration", "snd/hanukkah-theme.mp3"],
  ["Shalom from Israel", "snd/hanukkah-klezmer.mp3"],
  ["Jingle Bells", "snd/christmas.mp3"],
  ["Cozy Christmas", "snd/cozy-christmas.mp3"],
  ["Christmas Melody", "snd/christmas-melody.mp3"],
  ["Jingle Bells (Jazz version)", "snd/christmas-jazz.mp3"],
];
const mkA = (src, loop) => {
  const a = new Audio(src);
  a.loop = !!loop;
  a.preload = "auto";
  return a;
};
const A = {
  music: mkA(TR[0][1]),
  fire: mkA("snd/fireplace.mp3", 1),
  wind: mkA("snd/blizzard.mp3", 1),
  purr: mkA("snd/purr.mp3", 1),
  meows: ["snd/meow1.mp3", "snd/meow2.mp3", "snd/meow3.mp3"].map((x) => mkA(x)),
};
const VOL = { fire: 0.55, wind: 0.22, purr: 0.5, meow: 0.85 };
const cl = (v) => Math.max(0, Math.min(1, v));
let track = 0,
  mVol = 0.05,
  mMute = false;
P.tracks = TR.map(() => true);
/* settings are remembered in this browser (not the theme or the fire: the room always starts dark and lit) */
const KEY = "cabin.settings.v3",
  SAVED = ["anim", "snow", "lights", "fx", "d3", "music", "muteW", "sfx", "sfxMute", "lang", "vdim"]; // wans is not saved: every visit starts with the full writeup
function saveSettings() {
  try {
    const o = { mVol, mMute, tracks: P.tracks };
    SAVED.forEach((k) => (o[k] = P[k]));
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch (e) {}
}
(function () {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || "{}");
    SAVED.forEach((k) => typeof o[k] == typeof DEF_P[k] && (P[k] = o[k]));
    if (typeof o.mVol == "number") mVol = cl(o.mVol);
    if (typeof o.mMute == "boolean") mMute = o.mMute;
    if (Array.isArray(o.tracks) && o.tracks.length == TR.length && o.tracks.some(Boolean)) P.tracks = o.tracks.map(Boolean);
  } catch (e) {}
  track = P.tracks.indexOf(true);
  A.music.src = TR[track][1];
})();
/* hush(): a writeup video is playing and the cabin should keep quiet meanwhile */
const hush = () => !!vidEl && P.vmute,
  SV = () => (P.sfxMute || hush() ? 0 : P.sfx),
  tryPlay = (el) => {
    const r = el.play();
    if (r && r.catch) r.catch(() => {});
  };
function aApply() {
  A.music.volume = cl(mMute || hush() ? 0 : mVol);
  A.fire.volume = cl(VOL.fire * SV());
  if (!A.wind.paused && !wfd) A.wind.volume = cl(VOL.wind * SV());
  A.purr.volume = cl(VOL.purr * SV());
  if (AU.master) AU.master.gain.setTargetAtTime(SV(), AU.ctx.currentTime, 0.05);
  saveSettings();
  plrUI();
  document.querySelectorAll("#wmu,.muteall").forEach((b) => b.classList.toggle("muted", mMute && P.sfxMute));
  document.querySelectorAll("#wmu").forEach((b) => b.classList.toggle("dis", !!P.muteW));
}
function playSync() {
  if (P.music && !(P.muteW && document.body.classList.contains("wopen"))) tryPlay(A.music);
  else A.music.pause();
  if (P.fire) tryPlay(A.fire);
  else A.fire.pause();
  plrUI();
}
function plrUI() {
  const mp = $("mplay");
  if (!mp) return;
  const on = P.music && !A.music.paused;
  mp.textContent = on ? "❚❚" : "▶";
  mp.setAttribute("aria-label", on ? "Pause music" : "Play music");
  setTitle();
  panelSync();
}
let shownT = "",
  mq = null;
/* the song title always scrolls (repeated with a • so a short title still has something to scroll); still when animations are off */
function setTitle(force) {
  const o = $("mtitle"),
    i = o.firstElementChild,
    t = TR[track][0],
    key = t + NOANIM();
  if (key === shownT && !force) return;
  shownT = key;
  if (mq) {
    mq.cancel();
    mq = null;
  }
  i.textContent = t;
  o.classList.remove("run");
  if (NOANIM() || !i.animate) return;
  const unit = t + "  •  ";
  i.textContent = unit;
  const n = Math.max(1, Math.ceil((o.clientWidth + 1) / Math.max(1, i.scrollWidth))),
    grp = unit.repeat(n);
  i.textContent = grp + grp;
  const w = i.scrollWidth / 2;
  o.classList.add("run");
  mq = i.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-w}px)` }], {
    duration: (w / 38) * 1000,
    iterations: Infinity,
  });
}
addEventListener("resize", () => setTitle(true));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTitle(true));
function playTrack(t) {
  track = t;
  A.music.src = TR[t][1];
  if (P.music && !(P.muteW && document.body.classList.contains("wopen"))) tryPlay(A.music);
  plrUI();
}
/* next / previous song, skipping the ones unticked in the settings playlist */
function setTrack(d) {
  const n = TR.length;
  let t = track;
  for (let k = 0; k < n; k++) {
    t = (t + d + n) % n;
    if (P.tracks[t]) break;
  }
  playTrack(t);
}
A.music.addEventListener("ended", () => setTrack(1));
["play", "pause"].forEach((ev) => A.music.addEventListener(ev, plrUI));
let wfd = 0;
function fade(el, to, ms, done) {
  cancelAnimationFrame(wfd);
  const from = el.volume,
    t0 = performance.now();
  const f = (n) => {
    const u = Math.min(1, (n - t0) / ms);
    el.volume = cl(from + (to - from) * u);
    if (u < 1) wfd = requestAnimationFrame(f);
    else {
      wfd = 0;
      done && done();
    }
  };
  wfd = requestAnimationFrame(f);
}
function aInit() {
  if (AU.ctx) return AU.ctx;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return null;
  const c = (AU.ctx = new C());
  AU.master = c.createGain();
  AU.master.gain.value = SV();
  AU.master.connect(c.destination);
  AU.sfx = c.createGain();
  AU.sfx.connect(AU.master);
  const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  AU.nw = b;
  return c;
}
const aOn = () => AU.ctx && AU.ctx.state == "running";
function aStart() {
  const c = aInit();
  if (c && c.state != "running") c.resume().catch(() => {});
  playSync();
}
["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, aStart, { passive: true }));
setTimeout(playSync, 700);
function tone(f, t, a, d, type = "sine", bus) {
  const c = AU.ctx,
    o = c.createOscillator(),
    g = c.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(a, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0005, t + d);
  o.connect(g).connect(bus || AU.sfx);
  o.start(t);
  o.stop(t + d + 0.05);
}
function nburst(t, f, q, a, d, bus) {
  const c = AU.ctx,
    s = c.createBufferSource();
  s.buffer = AU.nw;
  const b = c.createBiquadFilter();
  b.type = "bandpass";
  b.frequency.value = f;
  b.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(a, t);
  g.gain.exponentialRampToValueAtTime(0.0005, t + d);
  s.connect(b)
    .connect(g)
    .connect(bus || AU.sfx);
  s.start(t, Math.random() * 2, d + 0.05);
}
const SFX = {
  glass() {
    if (!aOn()) return;
    const t = AU.ctx.currentTime;
    [
      [2637, 1],
      [3520, 0.7],
      [4186, 0.5],
      [5274, 0.35],
      [6645, 0.2],
    ].forEach(([f, a], i) => tone(f * (1 + Math.random() * 0.008), t, 0.15 * a, 0.5 + 0.7 / (i + 1)));
    nburst(t, 6000, 1, 0.12, 0.03);
  },
  sw(on) {
    if (!aOn()) return;
    const t = AU.ctx.currentTime;
    [0, 0.07].forEach((d, i) => {
      nburst(t + d, 2800, 2, 0.35, 0.02);
      tone(i ? 120 : 170, t + d, 0.3, 0.05, "sine");
    });
    tone(on ? 1760 : 1175, t + 0.1, 0.04, 0.35);
  },
  flare() {
    if (!aOn()) return;
    const t = AU.ctx.currentTime,
      s = AU.ctx.createBufferSource();
    s.buffer = AU.nw;
    const b = AU.ctx.createBiquadFilter();
    b.type = "bandpass";
    b.frequency.value = 900;
    b.Q.value = 0.8;
    const g = AU.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.45);
    s.connect(b).connect(g).connect(AU.sfx);
    s.start(t, Math.random() * 2, 0.5);
  },
};
function renderCandles() {
  let s = "";
  CAN.forEach((c, k) => {
    const [x, t, b] = c,
      h = CANH[k],
      st = H[h],
      lab = h + 1,
      state = ["locked", "out, writeup in progress", "lit, open writeup"][st];
    s += `<g class="cdl${st == 2 ? " pub" : st == 1 ? " av" : ""}" data-hard="${h}" tabindex="0" role="button" aria-label="Hard room ${lab}, ${String(HN[h]).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}: ${state}"><rect class="hit" x="${x - 10}" y="${t - 22}" width="20" height="${b - t + 38}" fill="transparent"/>`;
    if (st == 0) s += `<rect x="${x - 4.4}" y="${t - 1}" width="8.8" height="${b - t + 2}" rx="3" fill="#05070d" opacity=".62"/>`;
    else s += `<line x1="${x}" y1="${t - 1}" x2="${x}" y2="${t - 4}" stroke="#2a2118" stroke-width="1.1"/>`;
    /* a room with a team: a thin stripe in the team color winds around the candle, like a candy cane */
    const tc = st && TEAMC[lc((CONTENT.hard[h] || {}).team)];
    if (tc) {
      /* bands along the front half of a helix (x = sin, so they bend where the candle turns away), shaded towards the sides,
         under a thin glossy highlight */
      const r = 4.3,
        pitch = 13,
        rise = pitch * 0.38,
        w = 2.1,
        pt = (a, y0, k) => `${(x + r * Math.sin(a)).toFixed(2)} ${(y0 - (rise * k) / 12).toFixed(2)}`;
      let ln = "";
      for (let y0 = t - rise; y0 < b + rise + 4; y0 += pitch / 2) {
        let up = "",
          dn = "";
        for (let k = 0; k <= 12; k++) {
          const a = -Math.PI / 2 + (Math.PI * k) / 12;
          up += `${k ? "L" : "M"}${pt(a, y0, k)}`;
          dn = `L${pt(a, y0 + w, k)}` + dn;
        }
        ln += up + dn + "Z";
      }
      s += `<clipPath id="cc${h}"><rect x="${x - 3.5}" y="${t + 0.6}" width="7" height="${b - t - 0.6}" rx="2.2"/></clipPath><g clip-path="url(#cc${h})" class="ccw ccb"><path d="${ln}" fill="${tc}"/><path d="${ln}" fill="url(#ccx)"/><path d="${ln}" fill="url(#ccy)"/></g><g clip-path="url(#cc${h})" class="ccw cch"><rect x="${x - 4.1}" y="${t}" width="8.2" height="${b - t}" fill="url(#cch)"/></g>`;
    }
    if (st == 2)
      s += `<circle class="halo" cx="${x}" cy="${t - 11}" r="30" fill="url(#hg)"/><path class="flame" d="M${x} ${t - 3}C${x + 3.8} ${t - 6} ${x + 3.2} ${t - 13} ${x} ${t - 20}C${x - 3.2} ${t - 13} ${x - 3.8} ${t - 6} ${x} ${t - 3}Z" fill="url(#fw)"/><path class="flame" d="M${x} ${t - 3.5}C${x + 1.6} ${t - 5.5} ${x + 1.4} ${t - 9} ${x} ${t - 12}C${x - 1.4} ${t - 9} ${x - 1.6} ${t - 5.5} ${x} ${t - 3.5}Z" fill="#fff8dc"/>`;
    s += `<text class="cn" x="${x}" y="${b + 10}" text-anchor="middle">${lab}</text></g>`;
  });
  /* shading for the candle stripes: full in the lit middle, fading to the edges */
  const defs = `<defs><linearGradient id="ccg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".3" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient><mask id="ccm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#ccg)"/></mask><linearGradient id="ccx" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-opacity=".78"/><stop offset=".2" stop-opacity=".3"/><stop offset=".4" stop-opacity="0"/><stop offset=".66" stop-opacity=".18"/><stop offset="1" stop-opacity=".8"/></linearGradient><linearGradient id="ccy" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-opacity=".05"/><stop offset=".5" stop-opacity=".15"/><stop offset="1" stop-opacity=".55"/></linearGradient><linearGradient id="cch" x1="0" x2="1" y1="0" y2="0"><stop offset=".18" stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
  $("cg").innerHTML = defs + s;
}
/* the dreidel is always there; until hard room 10 is out it is greyed and its legend row is hidden */
function dreSync() {
  const c = $("dre"),
    im = $("dreimg"),
    s = H[9],
    d3 = window.THREE && dr && D3(),
    src = P.theme == "light" ? "img/dreidel_still_light.webp" : "img/dreidel_still_dark.webp",
    st = ["locked", "out, writeup in progress", "spinning, open writeup"][s];
  c.style.display = d3 ? "block" : "none";
  im.style.display = d3 ? "none" : "block";
  if (im.getAttribute("src") != src) im.src = src;
  [c, im].forEach((e) => {
    e.classList.toggle("lk", s == 0);
    e.setAttribute("aria-label", `Dreidel, hard room 10, ${HN[9]}: ${st}`);
  });
}
function sync() {
  if (panelsBuilt) vdUI(); // ⚙ Settings → "dim" switch changed
  document.body.classList.toggle("fireoff", !P.fire);
  aApply();
  const d = document.documentElement;
  d.dataset.theme = P.theme;
  document.body.classList.toggle("noanim", NOANIM());
  document.body.classList.toggle("nolights", !P.lights);
  $("lamp").setAttribute("aria-checked", P.theme == "light");
  document.querySelectorAll("#orns .orn").forEach((b) => {
    const i = +b.dataset.i,
      s = S[i],
      st = ["locked", "out — writeup in progress", "published — open writeup"][s];
    b.className = "orn" + (i == 24 ? " star" : "") + " s" + s;
    b.setAttribute("aria-label", `Room ${i}, ${NAMES[i]}: ${st}`);
  });
  renderCandles();
  dreSync();
  saveSettings();
  $("cAoc").textContent = S.filter((v) => v == 2).length;
  $("cSq").textContent = H.filter((v) => v == 2).length;
  panelSync();
}
function setTheme(t) {
  if (t != P.theme) SFX.sw(t == "light");
  P.theme = t;
  $("lh").classList.remove("on");
  $("lamp").classList.remove("hint");
  sync();
}
$("lamp").onclick = () => setTheme(P.theme == "dark" ? "light" : "dark");
/* hint */
setTimeout(() => {
  if (P.theme == "dark") {
    $("lamp").classList.add("hint");
    $("lh").classList.add("on");
    setTimeout(() => {
      $("lamp").classList.remove("hint");
      $("lh").classList.remove("on");
    }, 9000);
  }
}, 1500);
/* ---------- snow behind the glass; the mouse pushes it around ---------- */
const cv = $("snow"),
  cx = cv.getContext("2d");
let fl = [],
  storm = 0,
  last = 0,
  mx = 0,
  gust = 0,
  lx = null,
  px = -999,
  py = -999,
  sc = 1,
  dpr = 1;
function size() {
  const b = cv.getBoundingClientRect();
  dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.max(60, b.width * dpr);
  cv.height = Math.max(60, b.height * dpr);
  sc = Math.max(0.6, b.width / 370);
  const W = b.width,
    H = b.height;
  fl = Array.from({ length: innerWidth < 820 ? 60 : 140 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: (0.7 + Math.random() * 2.1) * sc,
    v: (0.4 + Math.random()) * sc,
    p: Math.random() * 6,
  }));
}
new ResizeObserver(size).observe($("stage"));
size();
addEventListener("pointermove", (e) => {
  mx = (e.clientX / innerWidth - 0.5) * 2;
  if (lx != null) gust = Math.max(-7, Math.min(7, gust + (e.clientX - lx) * 0.05));
  lx = e.clientX;
  const b = cv.getBoundingClientRect();
  px = e.clientX - b.left;
  py = e.clientY - b.top;
});
const SPR = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 48;
    const g = c.getContext("2d"),
      r = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.34, "rgba(255,255,255,.92)");
    r.addColorStop(0.42, "rgba(205,225,255,.5)");
    r.addColorStop(1, "rgba(180,210,255,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 48, 48);
    return c;
  })(),
  MO = $("modal");
function frame(t) {
  requestAnimationFrame(frame);
  if (MO.classList.contains("on")) {
    last = t;
    return;
  }
  const dt = Math.min(50, t - last);
  last = t;
  let k = 0;
  if (storm > 0) {
    k = Math.min(1, storm / 1500, (8000 - storm) / 1500);
    storm -= dt;
  }
  stormWind(P.snow ? k : 0);
  gust *= 0.95;
  const W = cv.width / dpr,
    H = cv.height / dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, W, H);
  if (!P.snow || NOANIM()) return;
  if (k) ((cx.fillStyle = `rgba(205,220,245,${k * 0.2})`), cx.fillRect(0, 0, W, H));
  const w = (mx * 1.1 + gust + k * 3 + Math.sin(t / 2600) * 0.3) * sc;
  fl.forEach((f) => {
    f.y += f.v * (1 + k * 3);
    f.x += w * (0.5 + (f.r * 0.25) / sc) + Math.sin(t / 900 + f.p) * 0.3 * sc;
    const dx = f.x - px,
      dy = f.y - py,
      dd = dx * dx + dy * dy,
      R = 60 * sc;
    if (dd < R * R) {
      const q = Math.sqrt(dd) + 1,
        m = (1 - q / R) * 3 * sc;
      f.x += (dx / q) * m;
      f.y += (dy / q) * m;
    }
    if (f.y > H) {
      f.y = -4;
      f.x = Math.random() * W;
    }
    if (f.x > W) f.x = 0;
    if (f.x < 0) f.x = W;
    const q2 = f.r * 2.4;
    cx.drawImage(SPR, f.x - q2, f.y - q2, q2 * 2, q2 * 2);
  });
}
requestAnimationFrame(frame);
/* Christmas-light twinkle: one canvas instead of ~140 animated elements (much cheaper to composite) */
const tw = $("tw"),
  tc = tw.getContext("2d"),
  TSP = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 40;
    const g = c.getContext("2d"),
      r = g.createRadialGradient(20, 20, 0, 20, 20, 20);
    r.addColorStop(0, "#fff8e0");
    r.addColorStop(0.38, "#ffd98a");
    r.addColorStop(0.72, "rgba(255,217,138,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 40, 40);
    return c;
  })();
const TSD = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 40;
  const g = c.getContext("2d"),
    r = g.createRadialGradient(20, 20, 0, 20, 20, 20);
  r.addColorStop(0, "rgba(22,12,5,1)");
  r.addColorStop(0.55, "rgba(22,12,5,.85)");
  r.addColorStop(1, "rgba(22,12,5,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 40, 40);
  return c;
})();
function twSize() {
  const b = tw.getBoundingClientRect(),
    d = Math.min(1.5, devicePixelRatio || 1);
  tw.width = Math.max(10, b.width * d);
  tw.height = Math.max(10, b.height * d);
}
new ResizeObserver(twSize).observe($("stage"));
twSize();
let twl = 0;
function twLoop(t) {
  requestAnimationFrame(twLoop);
  const still = NOANIM();
  if (t - twl < (still ? 1000 : 33) || MO.classList.contains("on") || document.body.classList.contains("nolights") || !window.TWL) return;
  twl = t;
  if (still) t = 4000; // animations off: one steady frame
  const W = tw.width,
    H = tw.height,
    r = W * 0.0031 * 1.0;
  tc.clearRect(0, 0, W, H);
  if (!still) {
    tc.globalCompositeOperation = "source-over"; // the bulbs painted in the picture dim down in the "off" phase
    for (const b of TWL) {
      const u = 0.5 - 0.5 * Math.cos(6.2832 * (((t / 1000 + b.l) / b.d) % 1));
      tc.globalAlpha = (1 - u) * 0.8;
      tc.drawImage(TSD, b.x * W - r * 1.1, b.y * H - r * 1.1, r * 2.2, r * 2.2);
    }
  }
  tc.globalCompositeOperation = "lighter";
  for (const b of TWL) {
    const u = ((t / 1000 + b.l) / b.d) % 1;
    tc.globalAlpha = still ? 0.9 : 0.05 + 0.95 * (0.5 - 0.5 * Math.cos(6.2832 * u));
    tc.drawImage(TSP, b.x * W - r, b.y * H - r, r * 2, r * 2);
  }
}
requestAnimationFrame(twLoop);
function doStorm() {
  if (!NOANIM()) storm = 8000;
}
let tt;
function toast(m) {
  const t = $("toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove("on"), 2200);
}
const roomUrl = (i, hard) => {
  const u = (hard ? CONTENT.hard[i - 1] : CONTENT.aoc[i]).link || CONTENT.event;
  return /^https?:\/\//i.test(u) ? u : CONTENT.event; // only http(s) links are ever opened
};
/* links out to a room ask first: the first click shows a small tooltip above the link, a second click on it (within a few seconds) opens it in a new tab.
   Socials, the Advent of Cyber button and links inside writeups open straight away. Phones have no room links, so this never shows there. */
const LTIP = document.createElement("div");
LTIP.id = "ltip";
LTIP.setAttribute("role", "status");
document.body.appendChild(LTIP);
let ltKey = null,
  ltEl = null,
  ltT;
function ltOff() {
  ltKey = ltEl = null;
  clearTimeout(ltT);
  LTIP.classList.remove("on");
}
/* returns true when this click should go through (second click on the same link) */
function ltArm(key, el) {
  if (ltKey == key) return ltOff(), true;
  ltKey = key;
  ltEl = el;
  ltShow(el, T("again"));
  clearTimeout(ltT);
  ltT = setTimeout(ltOff, 4000);
  return false;
}
/* places the tooltip above el (or below it when there is no room above) */
function ltShow(el, text, wide) {
  LTIP.textContent = text;
  LTIP.classList.toggle("wide", !!wide);
  const r = el.getBoundingClientRect(),
    w = LTIP.offsetWidth,
    h = LTIP.offsetHeight,
    below = r.top - h - 10 < 8; // no room above: show it underneath
  LTIP.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
  LTIP.style.top = (below ? r.bottom + 10 : r.top - h - 10) + "px";
  LTIP.classList.toggle("below", below);
  LTIP.classList.add("on");
}
/* hover/focus tooltips: hidden flags say why they are hidden; anything with data-tip shows that text. Phones get it as a message on tap */
const TIPS = "code[data-rd],[data-tip]";
function rdShow(e) {
  const c = e.target.closest && e.target.closest(TIPS);
  if (!c || ltKey) return;
  const tx = c.dataset.tip || T("redacted");
  if (e.type == "click") return void (matchMedia("(pointer:coarse)").matches && !c.matches("img.zoom") && toast(tx));
  ltShow(c, tx, true);
}
function rdHide(e) {
  if (!ltKey && e.target.closest && e.target.closest(TIPS)) LTIP.classList.remove("on");
}
document.addEventListener("mouseover", rdShow);
document.addEventListener("focusin", rdShow);
document.addEventListener("click", rdShow);
document.addEventListener("mouseout", rdHide);
document.addEventListener("focusout", rdHide);
document.addEventListener("pointerdown", (e) => ltEl && !ltEl.contains(e.target) && ltOff(), true);
document.addEventListener("keydown", (e) => e.key == "Escape" && ltOff());
const ltGone = () => (ltEl ? ltOff() : LTIP.classList.remove("on")); // scrolling moves the link away from its tooltip
addEventListener("wheel", ltGone, { passive: true });
addEventListener("scroll", ltGone, true);
addEventListener("resize", () => ltEl && ltOff());
/* Discord is not a link: hovering, focusing or tapping the icon opens a small card with the username and a copy button.
   The card lives outside the intro box (which scrolls and would cut it off) and stays open while the pointer is on it. */
(function () {
  const ic = document.querySelector(".isoc .dsc"),
    card = $("dtip");
  if (!ic || !card) return;
  let t;
  const isOn = () => card.classList.contains("on");
  function show() {
    clearTimeout(t);
    if (isOn()) return;
    const r = ic.getBoundingClientRect(),
      w = card.offsetWidth,
      h = card.offsetHeight,
      below = r.top - h - 12 < 8,
      x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    card.style.left = x + "px";
    card.style.top = (below ? r.bottom + 12 : r.top - h - 12) + "px";
    card.style.setProperty("--ax", r.left + r.width / 2 - x + "px"); // the little arrow points at the icon
    card.classList.toggle("below", below);
    card.classList.add("on");
    ic.setAttribute("aria-expanded", "true");
  }
  function hide(now) {
    clearTimeout(t);
    t = setTimeout(() => {
      card.classList.remove("on");
      ic.setAttribute("aria-expanded", "false");
    }, now ? 0 : 300);
  }
  const touch = (e) => e.pointerType == "touch";
  ic.addEventListener("pointerenter", (e) => touch(e) || show());
  ic.addEventListener("pointerleave", (e) => touch(e) || hide());
  card.addEventListener("pointerenter", (e) => touch(e) || show());
  card.addEventListener("pointerleave", (e) => touch(e) || hide());
  ic.addEventListener("click", () => (isOn() && matchMedia("(pointer:coarse)").matches ? hide(1) : show()));
  ic.addEventListener("keydown", (e) => {
    if (e.key == "Enter" || e.key == " ") e.preventDefault(), isOn() ? hide(1) : show();
  });
  ic.addEventListener("focus", () => ic.matches(":focus-visible") && show()); // keyboard focus only (a tap or click is handled above)
  const out = (e) => !ic.contains(e.relatedTarget) && !card.contains(e.relatedTarget) && hide();
  ic.addEventListener("focusout", out);
  card.addEventListener("focusout", out);
  document.addEventListener("pointerdown", (e) => isOn() && !ic.contains(e.target) && !card.contains(e.target) && hide(1));
  document.addEventListener("keydown", (e) => e.key == "Escape" && isOn() && (hide(1), ic.focus()));
  addEventListener("resize", () => isOn() && hide(1));
  addEventListener("scroll", (e) => isOn() && !card.contains(e.target) && hide(1), true);
})();
function clickH(k, el) {
  if (H[k] == 2) SFX.glass();
  if (k == 9 && H[9] == 1 && dr && !dr.one) dr.one = performance.now();
  if (H[k]) openW(k + 1, null, true, el); // out rooms without a writeup open too: the room details + "in progress"
  else toast(T("lockedH", k + 1));
}
function click(i, el) {
  if (S[i] == 2) SFX.glass();
  if (S[i]) openW(i, null, false, el); // out rooms without a writeup open too: the room details + "in progress"
  else toast(T("locked", i));
}
$("orns").addEventListener("click", (e) => {
  const b = e.target.closest(".orn");
  if (b) click(+b.dataset.i, b);
});
function cact(e) {
  const t = e.target.closest("[data-hard]");
  if (!t) return;
  if (e.type == "keydown" && e.key != "Enter" && e.key != " ") return;
  e.preventDefault();
  clickH(+t.dataset.hard, t);
}
$("ov").addEventListener("click", cact);
$("ov").addEventListener("keydown", cact);
const CN = `<svg viewBox="0 0 60 60" class="cn"><path d="M4 56V20Q4 4 20 4H56" fill="none" stroke="url(#gold)" stroke-width="2.5"/><path d="M12 56V26Q12 12 26 12H56" fill="none" stroke="#d9b85c" stroke-width="1" opacity=".7"/><path d="M4 4h10q-8 2-10 10z" fill="#d9b85c"/><circle cx="20" cy="20" r="3.5" fill="#ffd36b"/></svg>`;
const CORNERS = [0, 1, 2, 3].map((k) => CN.replace('class="cn"', 'class="cn c' + k + '"')).join("");
/* theme switch in a writeup: a light bulb (easy rooms) or a candle (hard rooms) — lit in light mode, out in dark mode */
const SPK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z" fill="currentColor" fill-opacity=".25"/><g class="sp-on"><path d="M15.5 9a4 4 0 010 6M18 6.500a7.500 7.500 0 010 11"/></g><g class="sp-off"><path d="M16 9.500l5 5M21 9.500l-5 5"/></g></svg>';
function toggleAllMute() {
  const m = !(mMute && P.sfxMute);
  mMute = m;
  P.sfxMute = m;
  if (!m) {
    if (mVol == 0) mVol = 0.05;
    if (P.sfx == 0) P.sfx = 0.3;
  }
  aApply();
  panelSync();
  document.querySelectorAll("#wmu").forEach((b) => b.classList.toggle("muted", m));
}
const IC = (inner) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`,
  BULB =
    IC('<g class="ic-on"><path d="M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z" fill="#ffd36b" stroke="#c98a10"/><path d="M9.5 19.5h5M10.5 22h3" stroke="#c98a10"/><path d="M12 .6v1M3.2 4.2l.8.8M20.8 4.2L20 5M1.2 11h1M21.8 11h1" stroke="#ffb347"/></g>') .replace("</svg>", "") +
    '<g class="ic-off"><path d="M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z"/><path d="M9.5 19.5h5M10.5 22h3"/></g></svg>',
  CANDLE =
    IC('<g class="ic-on"><path d="M12 1.5c1.9 2.4 3 4 3 5.4a3 3 0 11-6 0c0-1.4 1.1-3 3-5.4z" fill="#ffb347" stroke="#e07b00"/><path d="M12 9.5v2" stroke="#6b4a20"/></g>').replace("</svg>", "") +
    '<g class="ic-off"><path d="M12 11.5v-2" /><path d="M12 7c-1.4-1 1.4-2.2 0-3.8M14.6 6.6c-1-.8 1-1.8 0-3" opacity=".6"/></g><path d="M8 11.5h8V21H8z" fill="rgba(255,236,190,.28)"/><path d="M6 21.5h12"/></svg>';

/* ---------- writeup layout: title + divider, Overview (meta from rooms.json), Video Walkthrough, Writeup (detail filter), Wrap-up ---------- */
const DIFF = ["info", "easy", "medium", "hard", "insane"],
  KINDS = ["notes", "tldr", "q-room", "q-ex", "q-extra", "hints", "personal"],
  SVG = (p, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`,
  CT_IC = {
    website: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.6h.01M9.3 6.6h.01M12 9v11"/>',
    vm: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 8l2.5 2L7 12M11.5 12h4"/>',
    file: '<path d="M20.5 11.5l-8.4 8.4a5 5 0 01-7-7L13.6 4.4a3.4 3.4 0 014.8 4.8L9.9 17.7a1.7 1.7 0 01-2.4-2.4l7.8-7.8"/>',
    network: '<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="19" r="2.4"/><circle cx="19" cy="19" r="2.4"/><path d="M12 7.4v4.1M12 11.5L6.6 17.2M12 11.5l5.4 5.7"/>',
    cloud: '<path d="M7 18.5a4.5 4.5 0 01-.6-9A6 6 0 0118 9a4.75 4.75 0 01-.5 9.5z"/>',
    agent: '<rect x="4" y="7" width="16" height="11" rx="3"/><path d="M12 7V4.5M10.5 4h3M9 21l2.5-3M9.5 12h.01M14.5 12h.01M10 15h4"/>',
  },
  SHIELD = '<path d="M12 2.8l7.5 3v5.4c0 4.6-3.1 8.2-7.5 10-4.4-1.8-7.5-5.4-7.5-10V5.8z"/>',
  DIVIDER = (k) => `<img class="wdiv wd-${k}" src="content/img/dividers/aoc-${k}.webp" alt="" aria-hidden="true" data-fit>`;
function metaBar(room) {
  const parts = [],
    d = DIFF.indexOf(lc(room.difficulty)),
    team = lc(room.team),
    ct = (Array.isArray(room.content) ? room.content : []).map(lc).filter((c) => CT_IC[c]),
    tags = (Array.isArray(room.tags) ? room.tags : []).filter(Boolean);
  if (d >= 0) {
    const bars = [0, 1, 2, 3, 4].map((k) => `<rect x="${k * 4.2}" y="${12 - k * 3}" width="3" height="${4 + k * 3}" rx="1"${k <= d ? ' class="on"' : ""}/>`).join("");
    parts.push(`<span class="mchip mdiff d-${DIFF[d]}" tabindex="0" data-tip="${T("mDiff")}: ${T("d_" + DIFF[d])}">${SVG(bars, "0 0 20 16")}<span>${T("d_" + DIFF[d])}</span></span>`);
  }
  if (TEAMC[team]) parts.push(`<span class="mchip mteam t-${team}">${SVG(SHIELD)}<span>${T("team_" + team)}</span></span>`);
  if (ct.length) parts.push(`<span class="mcont" role="list" aria-label="${T("mContent")}">${ct.map((c) => `<span class="mci" role="listitem" tabindex="0" data-tip="${T("ct_" + c)}" aria-label="${T("ct_" + c)}">${SVG(CT_IC[c])}</span>`).join("")}</span>`);
  if (tags.length) parts.push(`<span class="mtags" aria-label="${T("mTags")}">${tags.map((t) => `<span class="tag">#${MD.esc(String(t))}</span>`).join("")}</span>`);
  return parts.length ? `<div class="meta">${parts.join("")}</div>` : "";
}
function wuMenu() {
  return `<div class="wmode"><label class="wck"><input type="checkbox" class="wans"><i aria-hidden="true"></i><span>${T("wAns1")}</span></label><p class="wmh">${T("wAns1H")}</p></div><p class="wempty" hidden>${T("wEmpty")}</p>`;
}
const SEC = (key, title, body, open) =>
  `<details class="sec l1 msec m-${key}"${open ? " open" : ""}><summary><h3 class="h1">${title}</h3></summary><div class="sc">${body}</div></details>`;
/* the Overview is short and always shown: no heading, no folding */
const OVERVIEW = (body) => `<div class="msec m-overview">${body}</div>`;
/* the room's walkthrough video (rooms.json "video") closes the Overview */
const ovVideo = (room) => (room.video ? `<div class="ovid">${MD.video(room.video, T("sVideo"), T("vdimBtn"), T("vRestart"))}</div>` : "");
/* the writeup body for room (lg = language of the markdown) */
function wuBody(room, lg, ui) {
  if (!room.md[lg]) {
    const meta = metaBar(room),
      wip = (k) => `<p class="wwip">${T(k)}</p>`,
      out = [OVERVIEW((meta || wip("wipOv")) + ovVideo(room))];
    out.push(SEC("writeup", T("sWriteup"), wip("wipW"), true), SEC("wrapup", T("sWrapup"), wip("wipWr"), true));
    return DIVIDER("title") + out.join(DIVIDER("section"));
  }
  const doc = MD.parse(room.md[lg], ui),
    ov = doc.sections.find((s) => s.key == "overview"),
    out = [OVERVIEW(metaBar(room) + (ov ? ov.html : "") + ovVideo(room))];
  for (const s of doc.sections)
    if (s.key != "overview")
      out.push(
        SEC(
          s.key,
          s.key == "writeup" ? T("sWriteup") : s.key == "wrapup" ? T("sWrapup") : MD.inline(s.title),
          (s.key == "writeup" ? wuMenu() : "") + s.html,
          true,
        ),
      );
  return DIVIDER("title") + out.join(DIVIDER("section"));
}

/* ---------- card stacks: slide between cards (arrows, swipe, ←/→); the box's height follows the current card ---------- */
const stCards = (st) => [...st.querySelector(":scope > .sv > .st").children].filter((c) => !c.hidden && !c.classList.contains("fh"));
const RO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => stH(e.target.closest(".stack")))) : null;
function stH(st) {
  const c = st && st.querySelector(":scope > .sv > .st > .card.on");
  if (c) st.querySelector(":scope > .sv").style.height = c.offsetHeight + "px";
}
function stShow(st, i, instant) {
  const cs = stCards(st),
    n = cs.length,
    tr = st.querySelector(":scope > .sv > .st");
  st.classList.toggle("one", n <= 1);
  if (!n) return;
  i = Math.max(0, Math.min(n - 1, i | 0));
  st._i = i;
  const rtl = getComputedStyle(st).direction == "rtl";
  if (instant || NOANIM()) tr.style.transition = "none";
  tr.style.transform = `translateX(${(rtl ? 1 : -1) * i * 100}%)`;
  if (instant || NOANIM()) tr.offsetWidth, (tr.style.transition = "");
  [...tr.children].forEach((c) => {
    const on = c === cs[i];
    c.classList.toggle("on", on);
    c.inert = !on;
    if (RO && !c._ro) RO.observe(c), (c._ro = 1);
  });
  st.querySelector(":scope > .cnav .cct").textContent = `${i + 1} / ${n}`;
  st.querySelector(":scope > .cnav .sp").disabled = i == 0;
  st.querySelector(":scope > .cnav .sn").disabled = i == n - 1;
  stH(st);
  wuFit(st);
}
const stGo = (st, d) => stShow(st, (st._i || 0) + d);

/* ---------- hints: each click adds the next hint card under the answer; the button goes when none are left ---------- */
function hintLabel(b) {
  const st = b.closest(".q").querySelector(".hstack .stack"),
    shown = [...st.querySelector(".st").children].filter((c) => !c.hidden).length;
  b.querySelector("small").textContent = `${shown + 1}/${b.dataset.total}`;
}
function hintNext(b) {
  const hs = b.closest(".q").querySelector(".hstack"),
    st = hs.querySelector(".stack"),
    cards = [...st.querySelector(".st").children],
    next = cards.find((c) => c.hidden);
  if (next) {
    next.hidden = false;
    hs.hidden = false;
    stShow(st, cards.filter((c) => !c.hidden).length - 1);
  }
  if (!cards.some((c) => c.hidden)) {
    const q = b.closest(".q");
    b.remove();
    q.classList.add("hdone");
  } else hintLabel(b);
}

/* ---------- writeup filter: everything, or (with "Answers only" checked) just the room questions and their answers ---------- */
const wuOn = () => new Set(P.wans ? ["q-room"] : KINDS);
const wuMenuSync = (w) => (w.querySelector(".wans").checked = P.wans);
function wuFilter(sheet) {
  const w = sheet.querySelector(".msec.m-writeup");
  if (!w || !w.querySelector(".wmode")) return; // no writeup yet: nothing to filter
  const on = wuOn();
  wuMenuSync(w);
  w.querySelectorAll(".fh").forEach((e) => e.classList.remove("fh"));
  w.querySelectorAll("[data-k]").forEach((e) => e.classList.toggle("fh", !on.has(e.dataset.k)));
  w.classList.toggle("nohints", !on.has("hints"));
  const seen = (el) => [...el.querySelectorAll("[data-k]")].some((x) => !x.closest(".fh"));
  /* a card with nothing left drops out of its stack, an empty stack hides (deepest first), then empty folding sections */
  [...w.querySelectorAll(".stack:not(.hints)")]
    .sort((a, b) => b.dataset.depth - a.dataset.depth)
    .forEach((st) => {
      let any = false;
      for (const c of st.querySelector(".st").children) {
        const v = seen(c);
        c.classList.toggle("fh", !v);
        any = any || v;
      }
      st.classList.toggle("fh", !any);
    });
  [...w.querySelectorAll(".sc details.sec")].reverse().forEach((d) => d.classList.toggle("fh", !seen(d)));
  w.querySelector(".wempty").hidden = seen(w);
  w.querySelectorAll(".stack:not(.hints)").forEach((st) => stShow(st, st._i || 0, true));
}

/* ---------- smart tables: too wide → shrunk to fit with "click to expand"; expanded → full size, scrollable ---------- */
function tblFit(tw) {
  if (!tw.offsetParent || tw.classList.contains("open")) return;
  const t = tw.querySelector("table");
  t.style.zoom = "";
  tw.classList.remove("fit");
  const cw = tw.clientWidth,
    sw = t.scrollWidth;
  if (sw > cw + 2) {
    t.style.zoom = (cw / sw).toFixed(4);
    tw.classList.add("fit");
  }
}
/* images: clickable to full size only when the real picture is bigger than what is shown */
function imgFit(img) {
  if (img.hasAttribute("data-fit") || !img.complete || !img.offsetParent) return;
  const z = img.naturalWidth > img.clientWidth + 8;
  img.classList.toggle("zoom", z);
  if (z) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.dataset.tip = T("imgOpen");
  } else img.removeAttribute("tabindex"), img.removeAttribute("role"), delete img.dataset.tip;
}
/* re-measures tables and images in el (the sheet, or a card/section that just appeared) */
function wuFit(el) {
  el.querySelectorAll(".tw").forEach((tw) => {
    if (!tw.querySelector(".tex"))
      tw.insertAdjacentHTML("afterbegin", `<button class="tex" type="button">⤢ ${T("tExpand")}</button><button class="tcl" type="button">⤡ ${T("tCollapse")}</button>`);
    tblFit(tw);
  });
  el.querySelectorAll("img.wimg").forEach(imgFit);
}
function lbOpen(img) {
  const lb = $("lbox"),
    i = lb.querySelector("img");
  i.src = img.currentSrc || img.src;
  i.alt = img.alt;
  lb.hidden = false;
  lb._from = img;
  lb.querySelector(".lbs").scrollTo(0, 0);
  lb.querySelector(".lbx").focus();
}
function lbClose() {
  const lb = $("lbox");
  if (lb.hidden) return false;
  lb.hidden = true;
  lb.querySelector("img").removeAttribute("src");
  lb._from && lb._from.focus && lb._from.focus();
  return true;
}
$("lbox").addEventListener("click", (e) => e.target.tagName != "IMG" && lbClose());
document.addEventListener("keydown", (e) => e.key == "Escape" && lbClose() && e.stopImmediatePropagation(), true);

/* everything the writeup needs once its HTML is in place */
function wuInit(sheet) {
  sheet.querySelectorAll(".hbtn").forEach(hintLabel);
  sheet.querySelectorAll(".stack").forEach((st) => stShow(st, 0, true));
  wuFilter(sheet);
  wuFit(sheet);
}
(function () {
  const sh = $("sheet");
  sh.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    let b;
    if ((b = t.closest(".cnav .sp, .cnav .sn"))) return stGo(b.closest(".stack"), b.classList.contains("sn") ? 1 : -1);
    if ((b = t.closest(".hbtn"))) return hintNext(b);
    if ((b = t.closest(".tw .tcl"))) {
      const tw = b.closest(".tw");
      tw.classList.remove("open");
      tblFit(tw);
      tw.scrollIntoView({ block: "nearest" });
      return;
    }
    if ((b = t.closest(".tw.fit:not(.open)"))) {
      b.classList.remove("fit");
      b.querySelector("table").style.zoom = "";
      b.classList.add("open");
      return;
    }
    if ((b = t.closest("img.wimg.zoom"))) return lbOpen(b);
  });
  sh.addEventListener("change", (e) => {
    if (!e.target.classList || !e.target.classList.contains("wans")) return;
    P.wans = e.target.checked;
    wuFilter(sh);
  });
  sh.addEventListener("keydown", (e) => {
    const t = e.target;
    if ((e.key == "Enter" || e.key == " ") && t.matches && t.matches("img.wimg.zoom")) return e.preventDefault(), lbOpen(t);
    if ((e.key == "Enter" || e.key == " ") && t.matches && t.matches(".tw.fit")) return e.preventDefault(), t.click();
    if (e.key != "ArrowLeft" && e.key != "ArrowRight") return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    const st = t.closest && t.closest(".stack");
    if (!st || st.classList.contains("one")) return;
    e.preventDefault();
    const rtl = getComputedStyle(st).direction == "rtl";
    stGo(st, (e.key == "ArrowRight") != rtl ? 1 : -1);
  });
  /* swipe between cards (touch, pen or a mouse drag) */
  let sw = null;
  sh.addEventListener("pointerdown", (e) => {
    const sv = e.target.closest && e.target.closest(".sv");
    sw = sv && !sv.parentElement.classList.contains("one") ? { st: sv.parentElement, x: e.clientX, y: e.clientY, id: e.pointerId } : null;
  });
  sh.addEventListener("pointerup", (e) => {
    if (!sw || e.pointerId != sw.id) return;
    const dx = e.clientX - sw.x,
      dy = e.clientY - sw.y,
      st = sw.st;
    sw = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    const rtl = getComputedStyle(st).direction == "rtl";
    stGo(st, (dx < 0) != rtl ? 1 : -1);
  });
  /* a folded section that opens, or a picture that finishes loading, may need measuring */
  sh.addEventListener("toggle", (e) => e.target.open && (wuFit(e.target), e.target.querySelectorAll(".stack").forEach(stH)), true);
  sh.addEventListener("load", (e) => e.target.matches && e.target.matches("img.wimg") && imgFit(e.target), true);
  let rz;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => $("modal").classList.contains("on") && wuFit(sh), 150);
  });
})();

/* ---------- where each writeup video was stopped (remembered in this browser), so pressing play again carries on from there ---------- */
const VPK = "cabin.vpos.v1";
let VPOS = {},
  vpT;
try {
  VPOS = JSON.parse(localStorage.getItem(VPK) || "{}") || {};
} catch (e) {}
/* the key of a player: "yt:<id>" for YouTube, the file for <video> */
const vKey = (f) => (f.tagName == "VIDEO" ? "f:" + f.getAttribute("src") : f.closest(".vyt") ? "yt:" + f.closest(".vyt").dataset.yt : "");
function vpSet(f, t, ended) {
  const k = vKey(f);
  if (!k) return;
  if (ended) delete VPOS[k];
  else if (t > 1) VPOS[k] = Math.floor(t); // the 0 a player reports while it loads doesn't wipe the spot
  vpSave();
}
function vpSave() {
  clearTimeout(vpT);
  vpT = setTimeout(() => {
    try {
      localStorage.setItem(VPK, JSON.stringify(VPOS));
    } catch (e) {}
  }, 600);
}
$("sheet").addEventListener("timeupdate", (e) => e.target.tagName == "VIDEO" && vpSet(e.target, e.target.currentTime), true);
$("sheet").addEventListener("ended", (e) => e.target.tagName == "VIDEO" && vpSet(e.target, 0, true), true);
$("sheet").addEventListener("loadedmetadata", (e) => e.target.tagName == "VIDEO" && VPOS[vKey(e.target)] && (e.target.currentTime = VPOS[vKey(e.target)]), true);

/* ---------- writeup videos: while one plays the cabin keeps quiet and (with the "dim while playing" switch under it) the page around it dims ---------- */
let vdRaf = 0;
function vidSet(el) {
  if (vidEl === el) return;
  vidEl = el;
  if (!el) $("vdim").classList.remove("on"); // the dimming lifts at once
  aApply();
  if (el && !vdRaf) vdRaf = requestAnimationFrame(vdLoop);
  vdLock();
}
/* while the page is dimmed around a playing video, the video glides to the middle of the writeup and the writeup stops scrolling */
let vdLocked = false,
  vdT;
function vdLock() {
  const sb = $("sheet").querySelector(".sbody"),
    on = !!(vidEl && P.vdim && vidEl.isConnected && sb);
  clearTimeout(vdT);
  if (!on) {
    vdLocked = false;
    if (sb) sb.classList.remove("vlock");
    return;
  }
  if (vdLocked) return;
  vdLocked = true;
  vdCenter(sb, NOANIM());
  vdT = setTimeout(() => vdLocked && sb.classList.add("vlock"), NOANIM() ? 0 : 700); // after the glide, scrolling is switched off
}
function vdCenter(sb, instant) {
  const r = vidEl.getBoundingClientRect(),
    sr = sb.getBoundingClientRect(),
    bar = sb.querySelector(".top").offsetHeight,
    mid = sr.top + bar + (sr.height - bar) / 2;
  sb.scrollTo({ top: sb.scrollTop + (r.top + r.height / 2 - mid), behavior: instant ? "auto" : "smooth" });
}
/* the window changed size (or the reader came back to this tab) while the page is dimmed: the layout moved, so the video is put back in the middle */
let vdRz;
function vdRecenter() {
  clearTimeout(vdRz);
  vdRz = setTimeout(() => {
    const sb = $("sheet").querySelector(".sbody");
    if (vdLocked && vidEl && vidEl.isConnected && sb) vdCenter(sb, true);
  }, 200);
}
addEventListener("resize", vdRecenter);
document.addEventListener("visibilitychange", () => !document.hidden && vdRecenter());
/* until then, the reader's own wheel / touch / keys don't scroll it */
const vdBlock = (e) => {
  if (!vdLocked) return;
  if (e.type == "keydown" && !["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) return;
  if (e.type == "keydown" && /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName) && e.key == " ") return;
  e.preventDefault();
};
["wheel", "touchmove"].forEach((ev) => addEventListener(ev, vdBlock, { passive: false }));
addEventListener("keydown", vdBlock);
/* the "dim while playing" switches under the videos: one remembered setting for all of them */
function vdUI() {
  $("sheet").querySelectorAll(".vdm").forEach((b) => b.setAttribute("aria-pressed", P.vdim));
  const x = $("vdim").querySelector(".vdx");
  x.title = T("vStop");
  x.setAttribute("aria-label", T("vStop"));
  if (!P.vdim) $("vdim").classList.remove("on");
  vdLock();
}
function vdToggle() {
  P.vdim = !P.vdim;
  saveSettings();
  panelSync();
  vdUI();
}
function vdLoop() {
  const d = $("vdim");
  if (!vidEl || !vidEl.isConnected || !$("modal").classList.contains("on")) {
    d.classList.remove("on");
    vdRaf = 0;
    if (vidEl) vidSet(null);
    return;
  }
  /* the clear window covers the video and the row under it (the "dim" switch stays reachable) */
  const box = vidEl.closest(".vid") || vidEl,
    r = box.getBoundingClientRect(),
    bar = box.nextElementSibling && box.nextElementSibling.classList.contains("vbar") ? box.nextElementSibling.getBoundingClientRect() : null,
    b = bar ? Math.max(r.bottom, bar.bottom + 6) : r.bottom;
  d.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${b - r.top}px`;
  d.classList.toggle("xin", r.top < 56); // no room above the video for the ✕: it goes inside its corner
  d.classList.toggle("on", P.vdim);
  vdRaf = requestAnimationFrame(vdLoop);
}
$("vdim").querySelector(".vdx").addEventListener("click", () => vidStop()); // the ✕ over a dimmed video: stop it, lift the dimming
const YT_O = "https://www.youtube.com";
/* pause the playing video (players are asked by message) and give the page back */
function vidStop() {
  const f = vidEl;
  vidSet(null);
  if (!f) return;
  f._quiet = Date.now() + 1500; // a "still playing" report on its way doesn't dim the page again
  if (f.tagName == "VIDEO") return f.pause();
  if (f.src.startsWith(YT_O)) f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [], id: 1, channel: "widget" }), YT_O);
  else if (/player\.vimeo\.com/.test(f.src)) f.contentWindow.postMessage(JSON.stringify({ method: "pause" }), "https://player.vimeo.com");
}
addEventListener("message", (e) => {
  if (!/^https:\/\/(www\.youtube(-nocookie)?\.com|player\.vimeo\.com)$/.test(e.origin)) return;
  const f = [...$("sheet").querySelectorAll("iframe")].find((x) => x.contentWindow === e.source);
  if (!f) return;
  let d = e.data;
  try {
    if (typeof d == "string") d = JSON.parse(d);
  } catch (_) {
    return;
  }
  if (!d) return;
  if (d.event == "ready" && /vimeo/.test(e.origin)) return vimeoListen(f);
  if (d.event == "infoDelivery" && d.info && typeof d.info.currentTime == "number") vpSet(f, d.info.currentTime); // YouTube reports where it is while playing
  if (d.event == "onStateChange" && d.info === 0) vpSet(f, 0, true); // watched to the end: next time from the start
  let st = null; // 1 playing · 0 stopped
  if (d.event == "onStateChange") st = d.info;
  else if (d.event == "infoDelivery" && d.info && d.info.playerState != null) st = d.info.playerState;
  else if (d.event == "play" || d.event == "playing") st = 1;
  else if (d.event == "pause" || d.event == "ended" || d.event == "finish") st = 0;
  if (st === 1 && !(f._quiet > Date.now())) vidSet(f);
  else if ((st === 0 || st === 2) && vidEl === f) vidSet(null);
});
const vimeoListen = (f) =>
  ["play", "pause", "ended"].forEach((v) => f.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value: v }), "https://player.vimeo.com"));
/* players only report their state after being asked to */
$("sheet").addEventListener(
  "load",
  (e) => {
    const f = e.target;
    if (f.tagName != "IFRAME") return;
    if (f.src.startsWith(YT_O)) {
      const say = (o) => f.contentWindow.postMessage(JSON.stringify({ ...o, id: 1, channel: "widget" }), YT_O);
      say({ event: "listening" });
      say({ event: "command", func: "addEventListener", args: ["onStateChange"] });
    } else if (/player\.vimeo\.com/.test(f.src)) vimeoListen(f);
  },
  true,
);
["play", "pause", "ended"].forEach((ev) =>
  $("sheet").addEventListener(
    ev,
    (e) => {
      if (e.target.tagName != "VIDEO") return;
      if (ev == "play") vidSet(e.target);
      else if (vidEl === e.target) vidSet(null);
    },
    true,
  ),
);

/* a YouTube thumbnail was clicked: load the real player in its place and start it. The page counts it as playing right away
   (cabin quiet, page dimmed); the player's own pause / end messages undo that */
function ytStart(b) {
  const id = b.closest(".vyt").dataset.yt,
    f = document.createElement("iframe");
  const at = VPOS["yt:" + id] || 0, // carry on where it was stopped
    he = P.lang == "he" ? "&hl=he&cc_lang_pref=he&cc_load_policy=1" : ""; // in Hebrew: Hebrew player and captions (when the video has a Hebrew or auto-generated track)
  f.src = `${YT_O}/embed/${encodeURIComponent(id)}?autoplay=1&enablejsapi=1&rel=0&playsinline=1${at ? "&start=" + at : ""}${he}&origin=${encodeURIComponent(location.origin)}`;
  f.title = b.getAttribute("aria-label").replace(/^▶\s*/, "");
  f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube won't play without knowing the embedding site
  b.replaceWith(f);
  vidSet(f);
}

/* "from the start" under a video: forget the saved spot and play it from 0:00 */
function vidRestart(b) {
  const box = b.closest(".vbar").previousElementSibling,
    f = box && box.querySelector("iframe, video"),
    tp = box && box.querySelector(".vplay");
  if (!box) return;
  if (box.classList.contains("vyt")) delete VPOS["yt:" + box.dataset.yt];
  if (f && f.tagName == "VIDEO") delete VPOS["f:" + f.getAttribute("src")];
  vpSave();
  if (tp) return ytStart(tp); // not loaded yet: load it, now from the start
  if (!f) return;
  f._quiet = 0;
  if (f.tagName == "VIDEO") return (f.currentTime = 0), tryPlay(f);
  const yt = (func, args) => f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args, id: 1, channel: "widget" }), YT_O),
    vm = (method, value) => f.contentWindow.postMessage(JSON.stringify({ method, value }), "https://player.vimeo.com");
  if (f.src.startsWith(YT_O)) yt("seekTo", [0, true]), yt("playVideo", []);
  else if (/player\.vimeo\.com/.test(f.src)) vm("setCurrentTime", 0), vm("play");
}

/* ---------- jump between sections: the ☰ button in the writeup bar lists the main sections and the writeup's parts ---------- */
const TOC_IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>';
let tocEls = [];
const tocMenu = () => $("wtocm");
function tocClose() {
  const m = tocMenu();
  if (m) m.remove(), $("wtoc") && $("wtoc").setAttribute("aria-expanded", "false");
}
function tocToggle() {
  if (tocMenu()) return tocClose();
  const sb = $("sheet").querySelector(".sbody"),
    vis = (el) => !el.closest(".fh, [hidden]"),
    name = (d) => d.querySelector(":scope > summary").textContent.trim(),
    items = [{ el: sb.querySelector(":scope > h2"), t: T("sOverview"), l: 1 }];
  sb.querySelectorAll(":scope > details.msec").forEach((d) => {
    items.push({ el: d, t: name(d), l: 1 });
    d.querySelectorAll(":scope > .sc > details.sec").forEach((p) => vis(p) && items.push({ el: p, t: name(p), l: 2 }));
  });
  tocEls = items.map((x) => x.el);
  /* the section the reader is in now (the last one whose top has passed the bar) */
  const line = sb.querySelector(".top").getBoundingClientRect().bottom + 12;
  let here = 0;
  items.forEach((x, i) => x.el.getBoundingClientRect().top <= line && (here = i));
  const m = document.createElement("nav");
  m.id = "wtocm";
  m.setAttribute("aria-label", T("toc"));
  m.innerHTML = items.map((x, i) => `<button type="button" data-ti="${i}" class="l${x.l}${i == here ? " here" : ""}">${MD.esc(x.t)}</button>`).join("");
  $("wtoc").after(m);
  $("wtoc").setAttribute("aria-expanded", "true");
  (m.querySelector(".here") || m.firstChild).focus({ preventScroll: true });
}
function tocGo(i) {
  const el = tocEls[i],
    sb = $("sheet").querySelector(".sbody");
  tocClose();
  if (!el) return;
  for (let d = el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; // unfold the way there
  const top = el.getBoundingClientRect().top - sb.getBoundingClientRect().top + sb.scrollTop - sb.querySelector(".top").offsetHeight - 10;
  sb.scrollTo({ top: i == 0 ? 0 : top, behavior: NOANIM() ? "auto" : "smooth" });
}
document.addEventListener("pointerdown", (e) => tocMenu() && !e.target.closest("#wtocm, #wtoc") && tocClose(), true);
document.addEventListener("keydown", (e) => {
  const m = tocMenu();
  if (!m) return;
  if (e.key == "Escape") return tocClose(), $("wtoc").focus(), e.stopImmediatePropagation();
  if (e.key == "ArrowDown" || e.key == "ArrowUp") {
    const bs = [...m.children],
      k = bs.indexOf(document.activeElement);
    bs[(k + (e.key == "ArrowDown" ? 1 : -1) + bs.length) % bs.length].focus();
    e.preventDefault();
  }
}, true);

/* writeup */
let cur = 0,
  opener,
  curHard = false;
/* opens the writeup (markdown from content/writeups) of easy room i, or of hard room i when hd is true; it follows the page language */
function openW(i, _, hd, src) {
  const wasOpen = $("modal").classList.contains("on");
  cur = i;
  if (hd !== undefined) curHard = hd;
  const hard = curHard,
    room = hard ? CONTENT.hard[i - 1] : CONTENT.aoc[i];
  let lg = P.lang;
  if (!room.md[lg] && (room.md.en || room.md.he)) lg = room.md.en ? "en" : "he"; // this writeup doesn't exist in the page language yet
  if (!wasOpen) opener = src || document.activeElement;
  const title = (lg == "he" && room.he) || room.title,
    df = room.difficulty || (hard ? "Hard" : "Easy"),
    ui = {
      hint: T("wHint"),
      ans: T("wAns"),
      vid: T("wVid"),
      dim: T("vdimBtn"),
      restart: T("vRestart"),
      note: T("wNote"),
      prev: T("prev"),
      next: T("next"),
      qRoom: T("qRoom"),
      qEx: T("qEx"),
      qExtra: T("qExtra"),
      qRoomH: T("qRoomH"),
      qExH: T("qExH"),
      qExtraH: T("qExtraH"),
    };
  vidSet(null);
  tocClose();
  $("sheet").dir = lg == "he" ? "rtl" : "ltr";
  $("sheet").className = "sheet" + (hard ? " hard" : "");
  $("sheet").innerHTML =
    (hard ? CORNERS : "") +
    `<div class="sbody"><div class="top"><span class="tl"><button id="wtoc" aria-label="${T("toc")}" title="${T("toc")}" aria-haspopup="true" aria-expanded="false">${TOC_IC}</button><button id="wth" aria-label="${T("wTheme")}" title="${T("wTheme")}">${hard ? CANDLE : BULB}</button><button id="wmu" class="${mMute && P.sfxMute ? "muted" : ""}${P.muteW ? " dis" : ""}" aria-label="${T("wMute")}" title="${T("wMute")}">${SPK}</button></span><span class="tr"><a class="tbtn" href="${roomUrl(i, hard)}" target="_blank" rel="noopener">${T("wOpen")}</a><span class="flags">${flagBtns(P.lang, room.md.en || room.md.he ? { en: !room.md.en, he: !room.md.he } : {})}</span><button id="cx" aria-label="${T("close")}" title="${T("close")}">✕</button></span></div><h2>${hard ? T("wHard") : T("wRoom")} ${i}: ${esc(title)}</h2>${wuBody(room, lg, ui)}</div>`;
  wuInit($("sheet"));
  vdUI();
  $("modal").classList.add("on");
  document.body.classList.add("wopen");
  if (P.muteW) A.music.pause(), plrUI();
  if (openP) showPanel(openP);
  $("cx").focus();
  if (!wasOpen) openFx(src);
}
const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/* writeup top bar buttons (no inline handlers: the page runs under a strict Content-Security-Policy) */
$("sheet").addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a.tbtn");
  if (e.target.closest && e.target.closest("#wtoc")) return void tocToggle();
  const ti = e.target.closest && e.target.closest("#wtocm [data-ti]");
  if (ti) return void tocGo(+ti.dataset.ti);
  const vp = e.target.closest && e.target.closest(".vplay");
  if (vp) return void ytStart(vp);
  const rs = e.target.closest && e.target.closest(".vrs");
  if (rs) return void vidRestart(rs);
  if (e.target.closest && e.target.closest(".vdm")) return void vdToggle();
  if (a) return void (ltArm("t" + a.href, a) || e.preventDefault()); // first click: ask; second: the link opens as usual
  const b = e.target.closest && e.target.closest("#wth,#wmu,#cx");
  if (!b) return;
  if (b.id == "wth") setTheme(P.theme == "dark" ? "light" : "dark");
  else if (b.id == "wmu") P.muteW ? toast(T("muteWOn")) : toggleAllMute();
  else closeW();
});
let closing = false;
function closeW() {
  const m = $("modal");
  if (!m.classList.contains("on") || closing) return;
  vidSet(null);
  lbClose();
  const fin = () => {
    m.classList.remove("on");
    document.body.classList.remove("wopen");
    if (P.muteW) playSync();
    closing = false;
    opener && opener.focus && opener.focus();
  };
  if (NOANIM() || !m.animate) {
    fin();
    return;
  }
  closing = true;
  meltCorners();
  if (stageAnim) {
    const a = stageAnim;
    stageAnim = null;
    a.reverse();
    a.onfinish = () => {
      a.cancel();
      $("stage").style.transformOrigin = "";
      $("stage").style.willChange = "";
    };
  }
  $("sheet").animate(
    [
      { opacity: 1, transform: "scale(1)" },
      { opacity: 0, transform: "scale(.92)" },
    ],
    { duration: 220, easing: "ease-in" },
  );
  m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-in" }).onfinish = fin;
}
function fxOrigin(el) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (el.classList.contains("orn"))
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      d: Math.max(16, Math.min(r.width, r.height)),
      c: (getComputedStyle(el).getPropertyValue("--c") || "#ffd36b").trim(),
    };
  if (el.classList.contains("cdl")) return { x: r.left + r.width / 2, y: r.top + r.height * 0.28, d: 22, c: "#ffb347" };
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, d: Math.min(r.width, r.height) * 0.5, c: "#ffd36b" };
}
let stageAnim = null,
  frostEl = null;
A.ice = mkA("snd/ice.mp3");
function flakeSprite(r, dpr) {
  const c = document.createElement("canvas"),
    n = Math.ceil(r * 2 * dpr) + 8;
  c.width = c.height = n;
  const g = c.getContext("2d");
  g.translate(n / 2, n / 2);
  g.scale(dpr, dpr);
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = "rgba(244,250,255,.9)";
  g.fillStyle = "rgba(250,253,255,.85)";
  g.shadowColor = "rgba(170,210,255,.8)";
  g.shadowBlur = 4;
  const R = Math.random,
    ty = (R() * 7) | 0;
  const L = (a, b, x, y) => {
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(x, y);
      g.stroke();
    },
    hex = (q, fill) => {
      g.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        g[k ? "lineTo" : "moveTo"](Math.sin(a) * q, -Math.cos(a) * q);
      }
      g.closePath();
      fill ? g.fill() : g.stroke();
    };
  if (ty == 0) {
    /* classic dendrite */ const arms = [0.34, 0.58, 0.8].map((v) => [v, 0.2 + R() * 0.22, 0.9 + R() * 0.3]);
    for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.lineWidth = 0.9;
      L(0, 0, 0, -r);
      for (const [p, l, a] of arms) {
        g.lineWidth = 0.6;
        for (const sg of [-1, 1]) L(0, -r * p, sg * Math.sin(a) * r * l * 1.5, -r * p - Math.cos(a) * r * l * 1.5);
      }
      g.restore();
    }
  } else if (ty == 1) {
    /* hexagonal plate */ g.lineWidth = 0.9;
    hex(r * 0.9);
    g.lineWidth = 0.6;
    hex(r * 0.55);
    hex(r * 0.25);
    for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      L(0, 0, 0, -r * 0.9);
      g.restore();
    }
  } else if (ty == 2) {
    /* simple star with bulbs */ for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.lineWidth = 1;
      L(0, 0, 0, -r);
      g.beginPath();
      g.arc(0, -r, r * 0.07 + 0.8, 0, 7);
      g.fill();
      g.lineWidth = 0.6;
      L(0, -r * 0.5, -r * 0.18, -r * 0.68);
      L(0, -r * 0.5, r * 0.18, -r * 0.68);
      g.restore();
    }
  } else if (ty == 3) {
    /* sectored plate: spokes with diamond heads */ for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.lineWidth = 0.8;
      L(0, 0, 0, -r * 0.7);
      g.beginPath();
      g.moveTo(0, -r * 0.6);
      g.lineTo(r * 0.14, -r * 0.8);
      g.lineTo(0, -r);
      g.lineTo(-r * 0.14, -r * 0.8);
      g.closePath();
      g.stroke();
      L(0, -r * 0.3, r * 0.2, -r * 0.42);
      L(0, -r * 0.3, -r * 0.2, -r * 0.42);
      g.restore();
    }
  } else if (ty == 4) {
    /* fern: many fine side branches */ for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.lineWidth = 0.8;
      L(0, 0, 0, -r);
      g.lineWidth = 0.5;
      for (let p = 0.2; p < 0.95; p += 0.14) {
        const l = (1 - p) * 0.5 + 0.12;
        for (const sg of [-1, 1]) L(0, -r * p, sg * r * l * 0.8, -r * p - r * l * 0.7);
      }
      g.restore();
    }
  } else if (ty == 5) {
    /* snow crystal with ring and petals */ g.lineWidth = 0.7;
    g.beginPath();
    g.arc(0, 0, r * 0.4, 0, 7);
    g.stroke();
    for (let k = 0; k < 6; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      g.lineWidth = 0.9;
      L(0, -r * 0.4, 0, -r);
      g.lineWidth = 0.6;
      g.beginPath();
      g.ellipse(0, -r * 0.72, r * 0.11, r * 0.2, 0, 0, 7);
      g.stroke();
      g.restore();
    }
  } else {
    /* tiny crystal: double hex star */ g.lineWidth = 0.8;
    for (let k = 0; k < 3; k++) {
      g.save();
      g.rotate((k * Math.PI) / 3);
      L(0, -r, 0, r);
      g.restore();
    }
    g.lineWidth = 0.6;
    hex(r * 0.5);
    hex(r * 0.5, 0);
    g.save();
    g.rotate(Math.PI / 6);
    hex(r * 0.32);
    g.restore();
  }
  g.beginPath();
  g.arc(0, 0, 1.4, 0, 7);
  g.fill();
  return c;
}
function growFrost(cv, host, dpr) {
  const ctx = cv.getContext("2d"),
    W = cv.width,
    H = cv.height,
    U = Math.min(W, H),
    R = Math.random,
    T = 1500;
  const heavy = [0, 1, 2, 3].map(() => 0.45 + R() * 0.95),
    corners = [
      [0, 0],
      [W, 0],
      [0, H],
      [W, H],
    ];
  const segs = [];
  let budget = 4800;
  function grow(x, y, ang, len, d, t0, w, a) {
    let t = t0,
      px = x,
      py = y,
      acc = 0,
      nb = (4 + R() * 7) * dpr;
    const step = 2.3 * dpr,
      n = Math.floor(len / step);
    let curl = (R() - 0.5) * 0.05;
    for (let i = 0; i < n && budget > 0; i++) {
      ang += (R() - 0.5) * 0.26 + curl;
      const nx = px + Math.cos(ang) * step,
        ny = py + Math.sin(ang) * step;
      t += step;
      segs.push([t, px, py, nx, ny, w, a * (1 - (i / n) * 0.55)]);
      budget--;
      px = nx;
      py = ny;
      acc += step;
      if (d < 4 && acc > nb) {
        acc = 0;
        nb = (4 + R() * 8) * dpr;
        const sg = R() < 0.5 ? -1 : 1,
          rem = 1 - i / n;
        grow(px, py, ang + sg * (0.9 + R() * 0.3), len * (0.3 + R() * 0.22) * rem, d + 1, t, w * 0.8, a * 0.85);
        if (R() < 0.7) grow(px, py, ang - sg * (0.9 + R() * 0.3), len * (0.25 + R() * 0.2) * rem, d + 1, t, w * 0.8, a * 0.85);
      }
    }
  }
  corners.forEach(([cx, cy], ci) => {
    const s = heavy[ci],
      m = Math.round(11 * s);
    for (let k = 0; k < m; k++) {
      const along = R() < 0.5,
        off = Math.pow(R(), 1.6) * U * 0.55;
      let x = cx,
        y = cy;
      if (along) x += (cx ? -1 : 1) * off;
      else y += (cy ? -1 : 1) * off;
      const fall = Math.max(0.15, 1 - off / (U * 0.6));
      grow(
        x,
        y,
        Math.atan2(H / 2 - y, W / 2 - x) + (R() - 0.5) * 1.1,
        U * (0.05 + 0.17 * s * R()) * fall,
        0,
        0,
        (0.75 + R() * 0.35) * dpr,
        0.4 + R() * 0.3,
      );
    }
  });
  for (let k = 0; k < 10; k++) {
    const e = (R() * 4) | 0,
      x = e < 2 ? R() * W : e == 2 ? 0 : W,
      y = e >= 2 ? R() * H : e == 0 ? 0 : H;
    grow(x, y, Math.atan2(H / 2 - y, W / 2 - x) + (R() - 0.5) * 0.9, U * (0.03 + 0.05 * R()), 1, 0, 0.9 * dpr, 0.4);
  }
  let tm = 1;
  for (const s of segs) if (s[0] > tm) tm = s[0];
  segs.forEach((s) => (s[0] /= tm));
  segs.sort((a, b) => a[0] - b[0]);
  /* haze */
  const hz = document.createElement("div");
  hz.className = "zhaze";
  heavy.forEach((h, i) => hz.style.setProperty("--h" + i, h.toFixed(2)));
  host.appendChild(hz);
  requestAnimationFrame(() => hz.classList.add("on"));
  /* snowflakes: random corners, sizes and moments */
  const nf = 3,
    used = [];
  for (let k = 0; k < nf; k++) {
    let ci;
    do {
      ci = (R() * 4) | 0;
    } while (used.includes(ci) && used.length < 4);
    used.push(ci);
    const [cx, cy] = corners[ci],
      r = 10 + R() * 14,
      sp = flakeSprite(r, dpr),
      fx = cx ? W - R() * 0.22 * W : R() * 0.22 * W,
      fy = cy ? H - R() * 0.24 * H : R() * 0.24 * H;
    sp.className = "zflake";
    sp.style.width = sp.width / dpr + "px";
    sp.style.height = sp.height / dpr + "px";
    sp.style.left = fx / dpr + "px";
    sp.style.top = fy / dpr + "px";
    sp.style.margin = `-${sp.height / dpr / 2}px 0 0 -${sp.width / dpr / 2}px`;
    host.appendChild(sp);
    const rot = R() * 60;
    sp.animate(
      [
        { opacity: 0, transform: `rotate(${rot}deg) scale(.35)` },
        { opacity: 0.5, transform: `rotate(${rot + 8}deg) scale(1)` },
      ],
      { duration: 900, delay: 200 + R() * 1200, easing: "cubic-bezier(.2,.8,.3,1)", fill: "both" },
    );
  }
  let i0 = 0;
  const t0 = performance.now();
  ctx.lineCap = "round";
  function tick(now) {
    const e = Math.min(1, (now - t0) / T),
      p = 1 - Math.pow(1 - e, 2.2);
    while (i0 < segs.length && segs[i0][0] <= p) {
      const [, x1, y1, x2, y2, w, a] = segs[i0++];
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, 0.4 + a * 0.7).toFixed(3)})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    if (e < 1 && host.isConnected) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
/* width of the cabin part of the screen: the writeup and its effects live inside the window, the outer walls stay outside */
function fxW() {
  const r = $("cabw").getBoundingClientRect();
  return Math.round(Math.min(innerWidth, r.right) - Math.max(0, r.left));
}
function iceCorners() {
  if (curHard) return warmGlow();
  if (frostEl) frostEl.remove();
  const f = (frostEl = document.createElement("div"));
  f.id = "zfrost";
  const dpr = 1,
    cv = document.createElement("canvas");
  cv.width = Math.round(fxW() * dpr);
  cv.height = Math.round(innerHeight * dpr);
  f.appendChild(cv);
  document.body.appendChild(f);
  growFrost(cv, f, dpr);
  /* the sound is loud for ~1.5 s and silent after, so the ice grows over exactly that time and then rests */
  if (!P.sfxMute) {
    A.ice.currentTime = 0;
    A.ice.volume = cl(0.75 * SV());
    tryPlay(A.ice);
  }
}
A.whoosh = mkA("snd/whoosh.mp3");
function warmGlow() {
  if (frostEl) frostEl.remove();
  const f = (frostEl = document.createElement("div"));
  f.id = "zfrost";
  f.className = "warm";
  f.innerHTML = '<div class="wglow"></div>';
  document.body.appendChild(f);
  const dpr = Math.min(1.5, devicePixelRatio || 1),
    cv = document.createElement("canvas");
  cv.width = Math.round(fxW() * dpr);
  cv.height = Math.round(innerHeight * dpr);
  f.appendChild(cv);
  const g = cv.getContext("2d"),
    W = cv.width,
    H = cv.height,
    R = Math.random,
    em = [];
  for (let k = 0; k < 46; k++)
    em.push({
      x: W * (0.1 + 0.8 * R()),
      y: H * (0.75 + 0.3 * R()),
      vx: (R() - 0.5) * 0.35 * dpr,
      vy: -(0.5 + R() * 1.3) * dpr,
      r: (0.8 + R() * 2) * dpr,
      ph: R() * 6.3,
      d: R() * 350,
      life: 900 + R() * 900,
    });
  const t0 = performance.now();
  (function tick(now) {
    if (!f.isConnected) return;
    const t = now - t0;
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    let alive = 0;
    for (const e of em) {
      const a = t - e.d;
      if (a < 0) {
        alive++;
        continue;
      }
      if (a > e.life) continue;
      alive++;
      const u = a / e.life,
        x = e.x + (e.vx * a) / 16 + Math.sin(e.ph + a / 260) * 6 * dpr,
        y = e.y + (e.vy * a) / 16,
        o = Math.sin(Math.PI * u) * 0.85,
        r = e.r * (1 - u * 0.4);
      const gr = g.createRadialGradient(x, y, 0, x, y, r * 4);
      gr.addColorStop(0, `rgba(255,${(190 + u * 30) | 0},110,${o})`);
      gr.addColorStop(0.35, `rgba(255,140,50,${o * 0.5})`);
      gr.addColorStop(1, "rgba(255,100,20,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, r * 4, 0, 7);
      g.fill();
    }
    if (alive) requestAnimationFrame(tick);
  })(t0);
  if (!P.sfxMute) {
    A.whoosh.currentTime = 0;
    A.whoosh.volume = cl(0.8 * SV());
    tryPlay(A.whoosh);
  }
}
function meltCorners() {
  if (!frostEl) return;
  const f = frostEl;
  frostEl = null;
  f.animate(
    [
      { opacity: 1, filter: "blur(0px)" },
      { opacity: 0, filter: "blur(3px)" },
    ],
    { duration: 800, easing: "ease-in", fill: "forwards" },
  ).onfinish = () => f.remove();
}
const FX = {
  zoom(o, m, sh) {
    const st = $("stage"),
      b = st.getBoundingClientRect(),
      small = SMALL();
    if (!small) {
      st.style.transformOrigin = `${o.x - b.left}px ${o.y - b.top}px`;
      if (stageAnim) stageAnim.cancel();
      st.style.willChange = "transform, filter"; // own GPU layer for the zoom
      stageAnim = st.animate(
        [
          { transform: "scale(1)", filter: "blur(0px) brightness(1)" },
          { transform: "scale(4.5)", filter: "blur(3px) brightness(1.2)" },
        ],
        { duration: 950, easing: "cubic-bezier(.6,0,.25,1)", fill: "forwards" },
      );
    }
    iceCorners();
    m.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 950, fill: "backwards" });
    sh.animate(
      small
        ? [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "scale(.82)" },
            { opacity: 0, transform: "scale(.82)", offset: 0.5 },
            { opacity: 1, transform: "scale(1)" },
          ],
      { duration: 1100, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
    );
  },
};
function openFx(el) {
  const m = $("modal"),
    sh = $("sheet"),
    o = fxOrigin(el);
  if (NOANIM() || !P.fx || !sh.animate || !o) return;
  const sr = sh.getBoundingClientRect(),
    top = Math.max(sr.top, 0),
    cy = top + Math.min(sr.height, innerHeight - top) / 2;
  sh.style.transformOrigin = `50% ${cy - sr.top}px`;
  FX.zoom(o, m, sh);
  setTimeout(() => {
    sh.style.transformOrigin = "";
  }, 1400);
}
$("modal").addEventListener("click", (e) => {
  if (e.target.id != "modal") return;
  if (vidEl) return vidStop(); // a click outside a playing video only stops the video (and the dimming), the writeup stays open
  closeW();
});
addEventListener("keydown", (e) => {
  if (e.key != "Escape" || !$("modal").classList.contains("on")) return;
  if (vidEl) return vidStop(); // like a click outside: Escape first only stops the playing video (and the dimming)
  closeW();
});

/* 3D dreidel */
let dr = null;
function initDre() {
  if (!window.THREE || dr) return;
  try {
    const c = $("dre"),
      R = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
    R.setPixelRatio(Math.min(2, devicePixelRatio));
    R.setSize(220, 280, false);
    const sc = new THREE.Scene(),
      cam = new THREE.PerspectiveCamera(28, 220 / 280, 0.1, 50);
    cam.position.set(0, 2.4, 9);
    cam.lookAt(0, 1.3, 0);
    const amb = new THREE.AmbientLight(0xffe6c8, 0.5),
      dl = new THREE.DirectionalLight(0xfff0d8, 0.65),
      pl = new THREE.PointLight(0xffa050, 0.45, 20);
    dl.position.set(3, 6, 5);
    pl.position.set(-4, 2, 3);
    sc.add(amb, dl, pl);
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a3e1c, roughness: 0.5, metalness: 0.15 }),
      brass = new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: 0.3, metalness: 0.8 });
    const mats = ["נ", "ג", "ה", "ש"].map((l) => {
      const k = document.createElement("canvas");
      k.width = k.height = 128;
      const g = k.getContext("2d");
      g.fillStyle = "#7a4a24";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#d9a93a";
      g.lineWidth = 4;
      g.strokeRect(8, 8, 112, 112);
      g.fillStyle = "#f3d27a";
      g.font = "700 78px Heebo,serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(l, 64, 70);
      return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(k), roughness: 0.45, metalness: 0.2 });
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), [mats[0], mats[2], wood, wood, mats[1], mats[3]]);
    body.position.y = 1.35;
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.707, 0.04, 0.85, 4), wood);
    cone.rotation.y = Math.PI / 4;
    cone.position.y = 0.425;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12), brass);
    h.position.y = 2.15;
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), brass);
    kn.position.y = 2.5;
    const g = new THREE.Group();
    g.add(body, cone, h, kn);
    const t = new THREE.Group();
    t.add(g);
    t.scale.setScalar(0.8);
    sc.add(t);
    const sh = new THREE.Mesh(
      new THREE.CircleGeometry(0.6, 24),
      new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.35 }),
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.01;
    sc.add(sh);
    dr = { R, sc, cam, g, t, amb, rot: 0.5, pa: 0, t0: performance.now(), last: performance.now() };
  } catch (e) {
    window.THREE = 0;
  }
}
function dreLoop(now) {
  requestAnimationFrame(dreLoop);
  if (!dr || !D3() || document.getElementById("modal").classList.contains("on") || (NOANIM() && now - dr.drawn < 500)) {
    if (dr) dr.last = now;
    return;
  }
  dr.drawn = now;
  const dt = Math.min(0.05, (now - dr.last) / 1000);
  dr.last = now;
  const rm = NOANIM();
  let spd = 0,
    tilt = 1.35;
  if (H[9] == 2) {
    if (!rm) {
      spd = 0.6;
      tilt = 0.06;
    } else tilt = 0.06;
  } else if (dr.one && !rm) {
    const e = (now - dr.one) / 1000;
    if (e < 0.7) {
      const u = e / 0.7;
      tilt = 1.35 - 1.29 * u;
      spd = 0.6 * u;
    } else {
      const c = e - 0.7 + 1.5;
      if (c < 5.5) {
        spd = 0.6;
        tilt = 0.06;
      } else if (c < 8) {
        const u = (c - 5.5) / 2.5;
        spd = 0.6 * (1 - u);
        tilt = 0.06 + 0.45 * u * u;
      } else if (c < 9.4) {
        const u = (c - 8) / 1.4;
        tilt = 0.5 + 0.85 * u * u;
      } else if (c < 10.4) tilt = 1.35;
      else dr.one = 0;
    }
  }
  dr.rot += spd * dt * 12;
  if (spd > 0) dr.pa += dt * (7 + tilt * 12);
  dr.g.rotation.y = dr.rot;
  dr.t.rotation.z = tilt * Math.cos(dr.pa);
  dr.t.rotation.x = tilt * Math.sin(dr.pa);
  dr.amb.intensity = P.theme == "dark" ? 0.4 : 0.85;
  dr.R.render(dr.sc, dr.cam);
}
["dre", "dreimg"].forEach((id) => {
  const el = $(id);
  el.addEventListener("mouseenter", () => $("wten").classList.add("pulse"));
  el.addEventListener("mouseleave", () => $("wten").classList.remove("pulse"));
  el.addEventListener("click", () => {
    if (matchMedia("(pointer:coarse)").matches && H[9] > 0 && !el._pv) {
      // phones: the first tap previews (names it above the scroll bar), the second opens
      el._pv = setTimeout(() => ((el._pv = 0), hvSet("")), 4000);
      hvSet(hvText(el));
      return;
    }
    clearTimeout(el._pv);
    el._pv = 0;
    hvSet("");
    clickH(9, el);
  });
  el.addEventListener("keydown", (e) => {
    if (e.key == "Enter" || e.key == " ") {
      e.preventDefault();
      clickH(9, el);
    }
  });
});

/* ---------- page language ---------- */
function applyLang() {
  const he = P.lang == "he",
    d = document.documentElement;
  d.lang = P.lang;
  d.dataset.lang = P.lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.innerHTML = T(e.dataset.i18n)));
  ["panel", "mpanel"].forEach((id) => ($(id).dir = he ? "rtl" : "ltr"));
  $("lang").innerHTML = flagBtns(P.lang);
  $("lang").setAttribute("aria-label", T("language"));
  buildPanels();
  if (window.refreshHints) refreshHints();
  sync(); // counters, panel state
  if (window.fitReady) fitAll();
}
function setLang(l) {
  if (P.lang == l) return;
  P.lang = l;
  applyLang();
  if ($("modal").classList.contains("on")) openW(cur); // the open writeup follows
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-l]");
  if (b) setLang(b.dataset.l);
});

/* ---------- panels: ⚙ Settings (top left) and the music button's "Music & sound"; only one is open at a time ---------- */
const SW = (k, label, hint) =>
    `<label class="sw"><span>${label}${hint ? `<small>${hint}</small>` : ""}</span><input type="checkbox" role="switch" data-p="${k}"><i aria-hidden="true"></i></label>`,
  VOLROW = (v, label) =>
    `<div class="vol"><button class="pi" data-a="${v}mute" aria-label="${label}"></button><input dir="ltr" type="range" min="0" max="1" step=".05" data-v="${v}" aria-label="${label} volume"><output></output></div>`,
  PHEAD = (t, extra = "") => `<div class="ph"><b>${t}</b><span class="pha">${extra}<button class="pi" data-a="close" aria-label="${T("close")}">✕</button></span></div>`,
  PANELS = { panel: "pbtn", mpanel: "mset" };
let openP = null;
function buildPanels() {
  $("panel").innerHTML = `${PHEAD(T("settings"), `<span class="langhd">${flagBtns(P.lang)}</span><button class="pi" data-a="reset" aria-label="${T("reset")}" title="${T("reset")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg></button>`)}<div class="pb">
<section><h3>${T("perf")}</h3>${SW("anim", T("anim"), T("animH"))}<div class="sub">${SW("fx", T("fx"), T("fxH"))}${SW("d3", T("d3"), T("d3H"))}</div><p class="note" id="pnote"></p></section>
<section><h3>${T("cabin")}</h3>${SW("theme", T("lampOn"), T("lampH"))}${SW("fire", T("fire"))}${SW("lights", T("lights"))}${SW("snow", T("snow"))}</section>

</div>`;
  $("mpanel").innerHTML = `${PHEAD(T("musicSound"), `<button class="pi muteall" data-a="muteall" aria-label="${T("wMute")}" title="${T("wMute")}">${SPK}</button>`)}<div class="pb">
<section><h3>${T("sfx")}</h3>${VOLROW("sfx", T("sfx"))}</section>
<section><h3>${T("music")}</h3>${SW("muteW", T("muteW"))}${VOLROW("mus", T("music"))}<ul class="pl" aria-label="${T("playlist")}">${TR.map(
    ([t], i) =>
      `<li><label><input type="checkbox" data-t="${i}"><i aria-hidden="true"></i><span>${t}</span></label><button class="pi" data-pt="${i}" aria-label="Play ${t}">▶</button></li>`,
  ).join("")}</ul></section></div>`;
  panelsBuilt = true;
}
function panelSync() {
  if (!panelsBuilt) return;
  const all = (q) => document.querySelectorAll(q),
    sp = (v, val, mute) => {
      const r = document.querySelector(`[data-v="${v}"]`),
        x = mute ? 0 : val;
      r.value = x;
      r.nextElementSibling.textContent = Math.round(x * 100) + "%";
      document.querySelector(`[data-a="${v}mute"]`).textContent = x == 0 ? "🔇" : "🔊";
    };
  all(".spanel input[data-p]").forEach((i) => {
    const k = i.dataset.p,
      dep = k == "snow" || k == "fx" || k == "d3"; // these only make sense while animations are on
    i.checked = k == "theme" ? P.theme == "light" : dep ? P[k] && P.anim : !!P[k];
    if (dep) {
      i.disabled = !P.anim;
      i.closest(".sw").classList.toggle("dis", !P.anim);
    }
  });
  sp("mus", mVol, mMute);
  sp("sfx", P.sfx, P.sfxMute);
  const left = P.tracks.filter(Boolean).length;
  all(".spanel input[data-t]").forEach((i) => {
    const k = +i.dataset.t;
    i.checked = P.tracks[k];
    i.disabled = P.tracks[k] && left == 1;
    i.closest("li").classList.toggle("cur", k == track && P.music && !A.music.paused);
  });
  $("pnote").textContent = RM ? T("noteRM") : !window.THREE ? T("note3D") : "";
}
function showPanel(id) {
  openP = openP === id ? null : id;
  for (const [p, b] of Object.entries(PANELS)) {
    $(p).classList.toggle("on", openP == p);
    $(b).setAttribute("aria-expanded", openP == p);
  }
}
function resetSettings() {
  const { theme, fire, lang } = P; // the room, and the language, stay as they are
  Object.assign(P, DEF_P, { theme, fire, lang, tracks: TR.map(() => true) });
  mVol = 0.05;
  mMute = false;
  try {
    localStorage.removeItem(KEY);
  } catch (e) {}
  if (D3()) initDre();
  playSync();
  sync();
}
$("pbtn").onclick = () => showPanel("panel");
$("mset").onclick = () => showPanel("mpanel");
addEventListener("keydown", (e) => {
  if (e.key == "Escape" && openP && !$("modal").classList.contains("on")) {
    const b = $(PANELS[openP]);
    showPanel(openP);
    b.focus();
  }
});
document.addEventListener("pointerdown", (e) => {
  if (openP && !e.target.closest(".spanel,#pbtn,#mset,#lang,[data-l]")) showPanel(openP);
});

(function () {
  const H_ = [
      ["#win", "t", "h0", 1, 1],
      ["#cg", "t", "h1", 1.5, 1.4],
      ["#cat", "c", "h2", 0.8, 0.9],
      ["#fp", "bi", "h3", 1, 1],
    ],
    hs = $("hints");
  H_.forEach(([sel, an, tx, gw, gh], i) => {
    const g = document.createElement("div");
    g.className = "hg";
    const l = document.createElement("div");
    l.className = "hh";
    l.dataset.k = tx;
    hs.append(g, l);
  });
  const tr = document.createElement("div");
  tr.className = "hh";
  tr.dataset.k = "h4";
  tr.style.cssText = "left:80%;top:21%;transform:translate(-100%,-50%)";
  hs.append(tr);
  window.refreshHints = () => hs.querySelectorAll(".hh").forEach((e) => (e.textContent = e.dataset.k == "h3" ? (P.lang == "he" ? "▲ " + T("h3") : T("h3") + " ▲") : T(e.dataset.k)));
  function place() {
    const st = $("stage"),
      sr = st.getBoundingClientRect();
    if (!sr.width) return;
    const kids = hs.children;
    H_.forEach(([sel, an, tx, gw, gh], i) => {
      const e = document.querySelector(sel);
      if (!e) return;
      const r = e.getBoundingClientRect(),
        g = kids[i * 2],
        l = kids[i * 2 + 1],
        cx = r.left + r.width / 2,
        cy = an == "t" ? r.top - 14 : an == "bi" ? r.bottom + 12 : r.top + r.height / 2,
        P_ = (v, o, d) => (((v - o) / d) * 100).toFixed(2) + "%";
      l.style.left = P_(cx, sr.left, sr.width);
      l.style.top = P_(cy, sr.top, sr.height);
      if (tx == "h3") {
        // the fireplace note would sit on the text box: put it just under the box, with an arrow pointing up
        const ib = $("intro").getBoundingClientRect();
        if (ib.width) {
          l.style.left = P_(ib.left + ib.width / 2, sr.left, sr.width);
          l.style.top = P_(ib.bottom + 16, sr.top, sr.height);
        }
      }
      g.style.left = P_(r.left + r.width / 2, sr.left, sr.width);
      g.style.top = P_(r.top + r.height / 2, sr.top, sr.height);
      g.style.width = ((r.width / sr.width) * 100 * gw).toFixed(2) + "%";
      g.style.height = ((r.height / sr.height) * 100 * gh).toFixed(2) + "%";
    });
  }
  window.placeHints = place;
  addEventListener("resize", place);
  new MutationObserver((m) => {
    if (document.body.classList.contains("hints")) place();
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
})();

(function () {
  const ok = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  async function cp(t) {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch (e) {
      const a = document.createElement("textarea");
      a.className = "cpytmp";
      a.value = t;
      a.style.cssText = "position:fixed;left:-999px;top:0;opacity:0";
      document.body.appendChild(a);
      a.select();
      let r = false;
      try {
        r = document.execCommand("copy");
      } catch (_) {}
      a.remove();
      return r;
    }
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest(".cpy");
    if (!b) return;
    e.preventDefault();
    const el = b.parentElement.querySelector("pre,code");
    if (!el) return;
    if (await cp(el.textContent.trim())) {
      const o = b.innerHTML;
      b.innerHTML = ok;
      b.classList.add("ok");
      toast(T("copied"));
      setTimeout(() => {
        b.innerHTML = o;
        b.classList.remove("ok");
      }, 1400);
    } else toast(T("copyFail"));
  });
})();

(function () {
  let lastPT = "mouse",
    cur = null;
  const SEL = ".orn.s2,.orn.s1,.cdl.pub,.cdl.av,#cat,#win";
  function setH(t, on) {
    t.classList.toggle("th", on);
    cur = on ? t : cur === t ? null : cur;
    t.dispatchEvent(new MouseEvent(on ? "mouseenter" : "mouseleave"));
    hvSet(on ? hvText(t) : ""); // phones: the preview tap names the thing above the scroll bar
  }
  addEventListener(
    "pointerdown",
    (e) => {
      lastPT = e.pointerType || "mouse";
      if (lastPT === "touch" && cur) {
        const t = e.target.closest && e.target.closest(SEL);
        if (t !== cur) setH(cur, false);
      }
    },
    true,
  );
  document.addEventListener(
    "click",
    (e) => {
      if (lastPT !== "touch") return;
      const t = e.target.closest && e.target.closest(SEL);
      if (!t || cur === t) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      setH(t, true);
    },
    true,
  );
})();
(function () {
  const hb = $("hbtn");
  let pin = false,
    hov = false,
    ht;
  const upd = () => {
    const v = pin || hov;
    document.body.classList.toggle("hints", v);
    hb.setAttribute("aria-expanded", v);
  };
  hb.addEventListener("click", () => {
    pin = !pin;
    upd();
  });
  hb.addEventListener("pointerenter", (ev) => {
    if (ev.pointerType === "touch") return;
    clearTimeout(ht);
    hov = true;
    upd();
  });
  hb.addEventListener("pointerleave", () => {
    ht = setTimeout(() => {
      hov = false;
      upd();
    }, 150);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pin) {
      pin = false;
      upd();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (pin && e.target !== hb && !hb.contains(e.target)) {
      pin = false;
      upd();
    }
  });
})();
document.querySelectorAll(".spanel").forEach((pn) => {
  pn.addEventListener("change", (e) => {
    const t = e.target,
      d = t.dataset;
    if (d.p) {
      if (d.p == "theme") setTheme(t.checked ? "light" : "dark");
      else {
        P[d.p] = t.checked;
        if (D3()) initDre();
        playSync();
        sync();
      }
    } else if (d.t != null) {
      P.tracks[+d.t] = t.checked;
      if (!P.tracks.some(Boolean)) P.tracks[+d.t] = true;
      if (!P.tracks[track]) setTrack(1);
      saveSettings();
      panelSync();
    } else if (d.v == "sfx") SFX.glass();
  });
  pn.addEventListener("input", (e) => {
    const t = e.target,
      v = t.dataset.v;
    if (v == "mus") {
      mVol = +t.value;
      mMute = mVol == 0;
      aApply();
    } else if (v == "sfx") {
      P.sfx = +t.value;
      P.sfxMute = P.sfx == 0;
      aApply();
    }
  });
  pn.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.a == "close") showPanel(openP);
    else if (d.a == "muteall") toggleAllMute();
    else if (d.a == "musmute") {
      mMute = !mMute;
      if (!mMute && mVol == 0) mVol = 0.05;
      aApply();
    } else if (d.a == "sfxmute") {
      P.sfxMute = !P.sfxMute;
      if (!P.sfxMute && P.sfx == 0) P.sfx = 0.3;
      aApply();
    } else if (d.a == "reset") resetSettings();
    else if (d.pt != null) {
      P.music = true;
      P.tracks[+d.pt] = true;
      playTrack(+d.pt);
      playSync();
    }
  });
});

/* ---------- window, cat and flames ---------- */
function windowClick() {
  doStorm();
}
$("win").addEventListener("click", windowClick);
$("win").addEventListener("keydown", (e) => {
  if (e.key == "Enter" || e.key == " ") {
    e.preventDefault();
    windowClick();
  }
});
/* click the "Side Quests" writing: wipe it away and write it again.
   The finger-on-glass sound is only heard while the pointer is over the window. */
A.rub = mkA("snd/rub.mp3");
let rubT = 0,
  rubStart = 0;
const winHov = () => !!document.querySelector("#win:hover,#wq:hover"),
  sideHov = () => !!document.querySelector(".sd:hover");
function rubSync() {
  const el = A.rub,
    t = (performance.now() - rubStart) / 1000,
    len = el.duration > 1 ? el.duration : 7.6;
  if (winHov() && SV() > 0 && !NOANIM() && t >= 0 && t < len - 0.05) {
    if (el.paused) {
      try {
        el.currentTime = t;
      } catch (e) {}
      el.volume = cl(0.6 * SV());
      tryPlay(el);
    }
  } else el.pause();
}
function replayQuests(first) {
  if (NOANIM()) return;
  const w = $("wtxt"),
    delay = first === true ? 0.5 : 0.15;
  w.classList.remove("go");
  w.style.setProperty("--wd", delay + "s");
  w.getBoundingClientRect(); // restart the animations
  w.classList.add("go");
  clearTimeout(rubT);
  A.rub.pause();
  rubStart = performance.now() + delay * 1000;
  rubT = setTimeout(rubSync, delay * 1000);
}
/* first writing: as soon as the loading screen is gone */
if (document.getElementById("ld")) document.addEventListener("cabin-shown", () => replayQuests(true), { once: true });
else replayQuests(true);
$("wq").addEventListener("click", replayQuests);
$("wq").addEventListener("keydown", (e) => {
  if (e.key == "Enter" || e.key == " ") {
    e.preventDefault();
    replayQuests();
  }
});
/* wind: while the pointer is over the window or over the snowy side areas, and louder during a snowstorm */
let stormK = 0;
const windLevel = () => cl(VOL.wind * SV() * (1 + stormK * 1.8));
function windIn() {
  const w = A.wind;
  if (w.paused) {
    w.currentTime = 0;
    w.volume = 0;
    tryPlay(w);
  }
  fade(w, windLevel(), 500);
}
function windOut() {
  if (A.wind.paused || stormK > 0) return;
  fade(A.wind, 0, 350, () => A.wind.pause());
}
function hoverSync() {
  rubSync();
  winHov() || sideHov() ? windIn() : windOut();
}
["win", "wq"].forEach((id) => {
  $(id).addEventListener("mouseenter", hoverSync);
  $(id).addEventListener("mouseleave", () => setTimeout(hoverSync, 40));
});
function stormWind(k) {
  if (k > 0) {
    stormK = k;
    if (A.wind.paused && SV()) {
      A.wind.currentTime = 0;
      A.wind.volume = 0;
      tryPlay(A.wind);
    }
    if (!wfd) A.wind.volume = windLevel();
  } else if (stormK > 0) {
    stormK = 0;
    if (winHov() || sideHov()) {
      if (!wfd) A.wind.volume = windLevel();
    } else fade(A.wind, 0, 600, () => A.wind.pause());
  }
}
const catEl = $("cat");
catEl.addEventListener("mouseenter", () => {
  A.purr.volume = cl(VOL.purr * SV());
  tryPlay(A.purr);
});
catEl.addEventListener("mouseleave", () => {
  A.purr.pause();
});
/* breathing: only the torso (back and belly) swells; head, tail and ear stay still */
(function () {
  const box = $("catv"),
    cd = box.querySelector("canvas.cd"),
    cl2 = box.querySelector("canvas.cl"),
    imgs = {};
  let cw = 0,
    ch = 0;
  ["dark", "lit"].forEach((n) => {
    const im = new Image();
    im.onload = () => {
      imgs[n] = im;
    };
    im.src = `img/cat_${n}.webp`;
  });
  function size() {
    const b = box.getBoundingClientRect(),
      d = Math.min(2, devicePixelRatio || 1);
    cw = Math.max(40, Math.round(b.width * d));
    ch = Math.max(20, Math.round(b.height * d));
    cd.width = cl2.width = cw;
    cd.height = cl2.height = ch;
  }
  new ResizeObserver(size).observe(box);
  size();
  const N = 140,
    pivot = (690 - 595) / 173;
  function draw(cv, im, a) {
    const g = cv.getContext("2d");
    g.clearRect(0, 0, cw, ch);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "low";
    const sw = im.naturalWidth / N,
      k = cw / im.naturalWidth,
      py = pivot * ch;
    for (let i = 0; i < N; i++) {
      const px = 130 + ((i + 0.5) / N) * 380,
        t = (px - 150) / (372 - 150),
        wgt = t > 0 && t < 1 ? Math.pow(Math.sin(Math.PI * t), 2) : 0,
        s = 1 + a * wgt;
      g.drawImage(im, i * sw, 0, sw, im.naturalHeight, i * sw * k - 0.3, py * (1 - s), sw * k + 0.6, ch * s);
    }
  }
  let ln = 0,
    ln2 = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    if (!imgs.dark || !imgs.lit || document.hidden || document.getElementById("modal").classList.contains("on")) return;
    const still = NOANIM();
    if (still && t - ln < 1000) return;
    if (!still && t - ln < 33) return; // 30 fps is plenty for a slow shimmer
    const lit = P.theme == "light",
      a = still ? 0 : 0.036 * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / 5600));
    if (!still && t - ln2 > 500) {
      ln2 = t; // the picture that is not visible only needs an occasional refresh (theme crossfade)
      draw(lit ? cd : cl2, lit ? imgs.dark : imgs.lit, a);
    }
    ln = t;
    draw(lit ? cl2 : cd, lit ? imgs.lit : imgs.dark, a);
    if (still) draw(lit ? cd : cl2, lit ? imgs.dark : imgs.lit, a);
  }
  requestAnimationFrame(loop);
})();
let lastMeow = -1;
function earTwitch(idle) {
  const ear = document.querySelector("#catv .ear");
  if (!ear || !ear.animate || NOANIM()) return;
  if (ear._a) ear._a.cancel();
  const r = Math.random,
    n = idle ? 1 : 1 + (r() < 0.4) + (r() < 0.18),
    amp = idle ? 3 + r() * 4 : 6 + r() * 9;
  let dir = r() < 0.5 ? -1 : 1;
  const kf = [{ transform: "rotate(0deg)" }];
  for (let k = 0; k < n; k++) {
    kf.push({ transform: `rotate(${(dir * amp * (1 - k * 0.2)).toFixed(1)}deg)` });
    kf.push({ transform: `rotate(${(-dir * amp * 0.35).toFixed(1)}deg)` });
    if (r() < 0.5) dir = -dir;
  }
  kf.push({ transform: "rotate(0deg)" });
  ear._a = ear.animate(kf, { duration: (idle ? 260 : 320) + n * 170 + r() * 220, easing: "ease-in-out" });
}
const meow = () => {
  A.meows.forEach((m) => {
    m.pause();
  });
  let k;
  do {
    k = (Math.random() * A.meows.length) | 0;
  } while (k === lastMeow && A.meows.length > 1);
  lastMeow = k;
  const m = A.meows[k];
  m.currentTime = 0;
  m.volume = cl(VOL.meow * SV());
  tryPlay(m);
  earTwitch(false);
};
catEl.addEventListener("click", meow);
catEl.addEventListener("keydown", (e) => {
  if (e.key == "Enter" || e.key == " ") {
    e.preventDefault();
    meow();
  }
});
function fireToggle() {
  P.fire = !P.fire;
  if (P.fire) SFX.flare();
  sync();
  playSync();
  toast(T(P.fire ? "fireOn" : "fireOff"));
}
$("fp").addEventListener("click", fireToggle);
/* the text box can cover the fireplace: a click (or hover) on the box that lands inside the fireplace still toggles it */
(function () {
  const box = $("intro"),
    over = (e) => {
      if (e.target.closest("a,button")) return false;
      const r = $("fp").getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
  box.addEventListener("click", (e) => over(e) && fireToggle());
  box.addEventListener("mousemove", (e) => (box.style.cursor = over(e) ? "pointer" : ""));
})();
$("fp").addEventListener("keydown", (e) => {
  if (e.key == "Enter" || e.key == " ") {
    e.preventDefault();
    fireToggle();
  }
});
$("mplay").onclick = () => {
  P.music = !P.music;
  playSync();
};
$("mprev").onclick = () => setTrack(-1);
$("mnext").onclick = () => setTrack(1);
/* mobile helpers */
/* ---------- sideways exploration: touch swipe, arrow buttons/keys, mouse drag ---------- */
const V = $("view"),
  sbI = document.querySelector("#sbar i");
let ctrR = 0.5,
  dragS = null,
  noClick = 0,
  hintT;
const maxS = () => V.scrollWidth - V.clientWidth;
function updScroll() {
  const m = maxS(),
    x = V.scrollLeft,
    can = m > 6;
  document.body.classList.toggle("canscroll", can);
  const st = $("stage"),
    lx = Math.max(0, Math.min(m, st.offsetLeft + 0.211 * st.offsetWidth - V.clientWidth / 2));
  updOx();
  ["sl", "fl"].forEach((i) => $(i).classList.toggle("on", can && x > lx + 10));
  const rx = Math.max(0, Math.min(m, st.offsetLeft + 0.86 * st.offsetWidth - V.clientWidth / 2));
  ["sr", "fr"].forEach((i) => $(i).classList.toggle("on", can && x < rx - 10));
  sbI.style.width = ((V.clientWidth / V.scrollWidth) * 100).toFixed(2) + "%";
  sbI.style.left = ((x / V.scrollWidth) * 100).toFixed(2) + "%";
  ctrR = (x + V.clientWidth / 2) / V.scrollWidth;
}
function centerView() {
  V.scrollLeft = midX();
  updScroll();
}
function hideHint() {
  clearTimeout(hintT);
  $("shint").classList.remove("on");
  $("sl").classList.remove("pulse");
  $("sr").classList.remove("pulse");
  if (window.hvSet) hvSet("");
}
V.addEventListener("scroll", updScroll, { passive: true });
let rzW = innerWidth,
  rzH = innerHeight,
  rzA = 0;
/* the view eases towards the middle on every frame while the window changes size (no waiting, no jump) */
function followMid() {
  rzA = 0;
  const to = midX(),
    d = to - V.scrollLeft;
  if (Math.abs(d) < 0.6) {
    V.scrollLeft = to;
    return;
  }
  V.scrollLeft += d * 0.22;
  rzA = requestAnimationFrame(followMid);
}
addEventListener("resize", () => {
  if (openP && (innerWidth != rzW || (innerHeight != rzH && !matchMedia("(pointer: coarse)").matches))) showPanel(openP);
  const changed = innerWidth != rzW || innerHeight != rzH;
  rzW = innerWidth;
  rzH = innerHeight;
  updScroll();
  if (changed && !rzA) rzA = requestAnimationFrame(followMid); // only a real size change eases back to the middle
});
/* the user's own scrolling always wins over the ease-to-middle */
["wheel", "touchstart", "pointerdown", "keydown"].forEach((ev) =>
  addEventListener(
    ev,
    () => {
      cancelAnimationFrame(rzA);
      rzA = 0;
    },
    { passive: true, capture: true },
  ),
);
$("lamp").addEventListener("mouseenter", () => document.body.classList.add("lamph"));
$("lamp").addEventListener("mouseleave", () => document.body.classList.remove("lamph"));
$("lamp").addEventListener("focus", () => document.body.classList.add("lamph"));
$("lamp").addEventListener("blur", () => document.body.classList.remove("lamph"));
["pointerdown", "wheel", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, hideHint, { passive: true }));
let anim = 0;
const stopAnim = () => {
  cancelAnimationFrame(anim);
  anim = 0;
};
function glide(to, ms = 1100) {
  stopAnim();
  to = Math.max(0, Math.min(maxS(), to));
  const from = V.scrollLeft;
  if (NOANIM() || Math.abs(to - from) < 2) {
    V.scrollLeft = to;
    return;
  }
  const t0 = performance.now(),
    e = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const f = (n) => {
    const u = Math.min(1, (n - t0) / ms);
    V.scrollLeft = from + (to - from) * e(u);
    if (u < 1) anim = requestAnimationFrame(f);
    else anim = 0;
  };
  anim = requestAnimationFrame(f);
}
const midX = () => Math.max(0, Math.min(maxS(), $("stage").offsetLeft + 0.5065 * $("stage").offsetWidth - V.clientWidth / 2)),
  leftX = () => Math.max(0, Math.min(maxS(), $("stage").offsetLeft + 0.211 * $("stage").offsetWidth - V.clientWidth / 2)),
  rightX = () => Math.max(0, Math.min(maxS(), $("stage").offsetLeft + 0.86 * $("stage").offsetWidth - V.clientWidth / 2)); // the tree in the middle
const step = (d) => {
  const x = V.scrollLeft,
    m = midX(),
    tol = 6;
  if (d > 0) glide(x < m - tol ? m : rightX());
  else glide(x > m + tol ? m : leftX());
};
["pointerdown", "wheel", "touchstart"].forEach((ev) => V.addEventListener(ev, stopAnim, { passive: true }));
$("sl").onclick = () => step(-1);
$("sr").onclick = () => step(1);
addEventListener("keydown", (e) => {
  if (
    $("modal").classList.contains("on") ||
    (e.target.closest && e.target.closest("input,select,textarea")) ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  if (e.key == "ArrowRight") {
    e.preventDefault();
    step(1);
  } else if (e.key == "ArrowLeft") {
    e.preventDefault();
    step(-1);
  } else if (e.key == "Home") {
    glide(leftX());
  } else if (e.key == "End") {
    glide(maxS());
  }
});
/* the mouse wheel is left alone: vertical wheel = vertical scrolling only (sideways: trackpad swipe, drag, arrows) */
V.addEventListener("pointerdown", (e) => {
  if (e.pointerType != "mouse" || e.button !== 0 || maxS() <= 6) return;
  dragS = { x: e.clientX, sx: V.scrollLeft, id: e.pointerId, moved: false };
});
V.addEventListener("pointermove", (e) => {
  if (!dragS || e.pointerId !== dragS.id) return;
  const dx = e.clientX - dragS.x;
  if (!dragS.moved && Math.abs(dx) > 5) {
    dragS.moved = true;
    V.classList.add("drag");
    try {
      V.setPointerCapture(e.pointerId);
    } catch (_) {}
    tip.style.display = "none";
  }
  if (dragS.moved) V.scrollLeft = dragS.sx - dx;
});
function endDrag(e) {
  if (!dragS || e.pointerId !== dragS.id) return;
  if (dragS.moved) noClick = performance.now();
  dragS = null;
  V.classList.remove("drag");
}
V.addEventListener("pointerup", endDrag);
V.addEventListener("pointercancel", endDrag);
document.addEventListener(
  "click",
  (e) => {
    if (performance.now() - noClick < 250) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);
centerView();
requestAnimationFrame(centerView);
addEventListener("load", centerView);
setTimeout(() => {
  if (maxS() > 6) {
    $("shint").classList.add("on");
    if (window.hvSet) hvSet("");
    $("sl").classList.add("pulse");
    $("sr").classList.add("pulse");
    hintT = setTimeout(hideHint, 9000);
  }
}, 1400);
if (D3()) initDre();
requestAnimationFrame(dreLoop);
applyLang();
/* ---------- fitting: text size, intro title, legend counters, language button, side areas ---------- */
const root = document.documentElement;
function fitAll() {
  const p = document.querySelector("#intro p");
  if (p) root.style.setProperty("--ft", getComputedStyle(p).fontSize); // tooltips, buttons and writeups use the intro text size
  const h = document.querySelector("#intro h1");
  if (h) {
    h.style.fontSize = "";
    const box = $("intro"),
      cs = getComputedStyle(box),
      room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let fs = parseFloat(getComputedStyle(h).fontSize);
    for (let i = 0; i < 12 && h.scrollWidth > room + 1 && fs > 12; i++) {
      fs *= 0.94;
      h.style.fontSize = fs + "px";
    }
  }
  /* legend: if a title and its counter do not fit on one line, both legends put the counter under the title */
  const lg = document.querySelector(".legend");
  if (lg) {
    lg.classList.remove("stack", "noarr");
    const wraps = [...lg.querySelectorAll(".gh b")].some((b) => b.querySelector(".cnt").offsetTop - b.firstElementChild.offsetTop > 3);
    lg.classList.toggle("stack", wraps);
    const gr = lg.querySelector(".lgrid");
    if (gr.scrollWidth > gr.clientWidth + 1) lg.classList.add("noarr"); // still too tight: drop the arrows, never the titles
    lg.classList.remove("col");
    if (gr.scrollWidth > gr.clientWidth + 1) lg.classList.add("col"); // the images would not fit: collapse into AoC 2026 on top, Side Quests below
  }
  /* outside the cabin (log walls + window frame): cosmetic only, loaded the first time the screen is wider than the picture */
  const w = Math.floor((innerWidth - $("stage").offsetWidth) / 2);
  if (w >= 16) {
    sdw = Math.max(sdw, w);
    root.style.setProperty("--sdw", sdw + "px");
    if (!sidesOn && !sidesBusy) enableSides();
  }
  const lock = innerWidth >= $("stage").offsetWidth;
  if (document.body.classList.contains("locked") != lock) {
    document.body.classList.toggle("locked", lock); // wide enough: the cabin is fixed in the middle, no scrolling, no arrows
    V.scrollLeft = lock ? 0 : midX(); // the same picture before and after: no jump when the walls start to scroll
    updScroll();
  }
  updOx();
  /* language button: on top next to the others while it fits, in the settings only when there is really no room */
  document.body.classList.remove("langin");
  const tb = $("tbar"),
    vis = [...tb.children].filter((c) => c.offsetWidth > 0 && c.id != "hbtn"),
    r = $("cabw").getBoundingClientRect(),
    avail = Math.min(innerWidth, r.right, Math.max(0, r.left) + ($("hbtn").offsetWidth || matchMedia("(pointer:coarse)").matches ? 1e9 : $("intro").offsetWidth || 1e9)) - Math.max(0, r.left),
    need = 28 + vis.reduce((a, c) => a + c.offsetWidth, 0) + 8 * (vis.length - 1);
  document.body.classList.toggle("langin", need > avail);
}
/* every control stays inside the cabin: the toolbar follows the stage's left edge, never the outside walls */
function updOx() {
  const r = $("cabw").getBoundingClientRect(),
    l = Math.max(0, Math.round(r.left)),
    rr = Math.max(0, Math.round(innerWidth - r.right));
  const key = Math.round(r.left) + "," + Math.round(r.right);
  if (key != updOx.l) {
    updOx.l = key;
    document.documentElement.style.setProperty("--sl", Math.round(r.left) + "px");
    document.documentElement.style.setProperty("--sr", Math.round(innerWidth - r.right) + "px");
    document.documentElement.style.setProperty("--ox", l + "px");
    document.documentElement.style.setProperty("--oxr", rr + "px");
  }
}
let oxN = 0;
function kickOx() {
  if (oxN > 0) return void (oxN = 45);
  oxN = 45;
  (function t() {
    updOx();
    if (--oxN > 0) requestAnimationFrame(t);
  })();
}
V.addEventListener("scroll", kickOx, { passive: true });
addEventListener("resize", kickOx);
new MutationObserver(kickOx).observe(document.body, { attributes: true, attributeFilter: ["class"] });
new ResizeObserver(kickOx).observe($("cabw"));
let sdw = 0,
  sidesOn = false,
  sidesBusy = false,
  cabinShown = false;
document.addEventListener("cabin-shown", () => (cabinShown = true), { once: true });
const sidesImgs = () =>
  Promise.all(
    ["img/logwall.webp", "img/frame_l.webp", "img/frame_r.webp"].map((u) => {
      const i = new Image();
      i.src = u;
      return i.decode ? i.decode().catch(() => {}) : new Promise((r) => (i.onload = i.onerror = r));
    }),
  );
/* the first time: the waiting screen covers the load (at start it simply waits for it too); once loaded the walls stay, even if the window gets smaller again */
function enableSides() {
  sidesBusy = true;
  const ld = document.getElementById("ld"),
    late = cabinShown && ld;
  if (late) {
    ld.style.transition = "none"; // the waiting screen appears at once, no fade-in
    ld.classList.remove("out");
    void ld.offsetWidth;
    ld.style.transition = "";
  }
  sidesP = Promise.all([sidesImgs(), new Promise((r) => setTimeout(r, late ? 900 : 0))]).then(() => {
    document.body.classList.add("sides");
    sidesOn = true;
    sidesBusy = false;
    fitAll();
    centerView();
    if (late && !ld.dataset.rz) ld.classList.add("out");
  });
}
let sidesP = null;
window.addEventListener("resize", fitAll);
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitAll);
addEventListener("load", fitAll);

/* the outside areas only carry the wind sound (see hoverSync) */
const SD = [...document.querySelectorAll(".sd")].map((el) => ({ el }));
SD.forEach((d) => {
  d.el.addEventListener("mouseenter", hoverSync);
  d.el.addEventListener("mouseleave", () => setTimeout(hoverSync, 40));
});
/* ---------- hover hints: a quiet line above the scroll bar names the room or what a click does ---------- */
const HV = $("hov");
const COARSE = matchMedia("(pointer:coarse)").matches;
function hvSet(tx) {
  if (COARSE) tx = (tx || T("dtap")).replace(/\bclick\b/g, "tap"); // phones: the usual message is the tap instructions
  const idle = COARSE && tx == T("dtap");
  if ($("shint").classList.contains("on")) tx = "";
  HV.classList.toggle("idle", idle);
  HV.textContent = tx;
  HV.classList.toggle("on", !!tx);
}
window.hvSet = hvSet;
if (COARSE) setTimeout(hvSet, 200, "");
const MOB = matchMedia("(pointer:coarse)").matches;
/* room names are English: isolate them so they sit in one piece inside a Hebrew (right-to-left) line */
const ISO = (s) => "⁨" + s + "⁩";
function hvText(e) {
  const o = e.closest(".orn[data-i]");
  if (o) {
    const i = +o.dataset.i;
    return `${T("wRoom")} ${i}: ${ISO(NAMES[i])} · ${T(["hvL", MOB ? "hvRm" : "hvR", "hvW"][S[i]])}`;
  }
  const c = e.closest(".cdl[data-hard]");
  if (c) {
    const k = +c.dataset.hard;
    return `${ISO(HN[k])} · ${T(["hvL", MOB ? "hvRm" : "hvR", "hvW"][H[k]])}`;
  }
  if (e.closest("#dre,#dreimg")) return H[9] ? `${ISO(HN[9])} · ${T(H[9] == 1 ? (MOB ? "hvRm" : "hvR") : "hvD")}` : `${T("wHard")} 10 · ${T("hvL")}`;
  if (e.closest("#lamp")) return T("hvLamp");
  if (e.closest("#fp")) return T("hvFire");
  if (e.closest("#wq")) return T("hvWq");
  if (e.closest("#win")) return T("hvWin");
  if (e.closest("#cat")) return T("hvCat");
  return "";
}
document.addEventListener("pointerover", (e) => {
  if (e.pointerType == "touch" || !e.target.closest) return;
  const t = $("shint").classList.contains("on") ? "" : hvText(e.target); // not while the "drag" hint is showing
  HV.textContent = t;
  HV.classList.toggle("on", !!t);
});
document.documentElement.addEventListener("pointerleave", (e) => {
  if (e.pointerType == "touch") return; // a lifted finger "leaves" the page: the phone message must stay
  HV.classList.remove("on");
});
window.fitReady = 1;
fitAll();
Promise.resolve(sidesP).then(() => window.cabinReady && window.cabinReady());

/* while the window is being resized the waiting screen covers everything (before anything can visibly move) and fades out a second after it settles */
(function () {
  const ld = document.getElementById("ld");
  if (!ld) return;
  let t,
    w0 = innerWidth,
    h0 = innerHeight;
  const done = () => {
    if (sidesBusy) return void (t = setTimeout(done, 300));
    delete ld.dataset.rz;
    ld.classList.add("out");
  };
  /* desktop windows squeezed too small to read or to keep the picture together: the waiting screen shows a friendly message instead */
  const tinyNow = () => !matchMedia("(pointer:coarse)").matches && (innerWidth < 300 || innerHeight < 230);
  function tinyCheck() {
    const tn = tinyNow();
    if (tn) {
      clearTimeout(t);
      ld.dataset.rz = 1;
      ld.classList.add("tiny");
      ld.style.transition = "none";
      ld.classList.remove("out");
      void ld.offsetWidth;
      ld.style.transition = "";
    } else if (ld.classList.contains("tiny")) {
      ld.classList.remove("tiny");
      clearTimeout(t);
      t = setTimeout(done, 1000);
    }
    return tn;
  }
  document.addEventListener("cabin-shown", () => setTimeout(tinyCheck, 0), { once: true });
  /* coming back to this tab, browsers can report a size change (toolbars, a window resized meanwhile): that is no reason to cover the cabin */
  let back = 0;
  document.addEventListener("visibilitychange", () => (back = document.hidden ? Infinity : Date.now() + 1500));
  addEventListener(
    "resize",
    () => {
      if (!cabinShown) return;
      if (tinyCheck()) return;
      if (innerWidth == w0 && innerHeight == h0) return;
      w0 = innerWidth;
      h0 = innerHeight;
      if (Date.now() < back) return; // hidden, or just shown again
      if (ld.classList.contains("out")) {
        ld.style.transition = "none";
        ld.classList.remove("out");
        void ld.offsetWidth;
        ld.style.transition = "";
      }
      ld.dataset.rz = 1;
      clearTimeout(t);
      t = setTimeout(done, 1000);
    },
    true,
  );
})();

/* phones: ask for portrait (the lock only works in some browsers; otherwise the "turn your phone" screen covers a too-short landscape view) */
try {
  if (matchMedia("(pointer:coarse)").matches && screen.orientation && screen.orientation.lock) screen.orientation.lock("portrait").catch(() => {});
} catch (e) {}

/* the text box always starts at the top, where the title is */
(function () {
  const ib = document.getElementById("intro"),
    top = () => ib && (ib.scrollTop = 0);
  document.addEventListener("cabin-shown", top);
  addEventListener("load", top);
  [200, 900, 1800].forEach((ms) => setTimeout(top, ms));
})();
