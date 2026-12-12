/* sound: recorded loops, the music player and the small synthesised sound effects */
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
/* leaving the page (closing the tab, going to another site) silences everything; some browsers would otherwise keep
   the <audio> loops going. Switching to another tab does not: the music keeps playing there. */
function aStopAll() {
  [A.music, A.fire, A.wind, A.purr, ...A.meows].forEach((a) => a.pause());
  if (AU.ctx && AU.ctx.state == "running") AU.ctx.suspend().catch(() => {});
}
addEventListener("pagehide", aStopAll);
addEventListener("pageshow", (e) => {
  if (!e.persisted) return; // back from the back/forward cache: play again as the settings say
  if (AU.ctx && AU.ctx.state == "suspended") AU.ctx.resume().catch(() => {});
  playSync();
});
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
/* the 🔊 button in a writeup: mutes (or brings back) the music and the sound effects together */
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
