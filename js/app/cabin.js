/* the cabin itself: window, quests, wind, cat, fireplace and the music buttons */
/* ---------- window, cat and flames ---------- */
function windowClick() {
  doStorm();
}
$("win").addEventListener("click", windowClick);
onActivate($("win"), () => windowClick());
/* click the "Side Quests" writing: wipe it away and write it again.
   The finger-on-glass sound is only heard while the pointer is over the window. */
A.rub = mkA("snd/rub.mp3");
let rubT = 0,
  rubCut = 0,
  rubStart = 0;
/* the sound has two strokes ("Side" 0-3.4 s, "Quests" 3.7-7.4 s); the writing is quicker (css/scene.css #wtxt), so each stroke
   plays only while its word is written: [from, to) on the writing's clock → where that moment is in the sound */
const RUB = [
  [0, 2.15, 0],
  [2.15, 4.95, 3.7],
];
const winHov = () => !!document.querySelector("#win:hover,#wq:hover"),
  sideHov = () => !!document.querySelector(".sd:hover");
function rubSync() {
  const el = A.rub,
    t = (performance.now() - rubStart) / 1000,
    seg = RUB.find(([a, b]) => t >= a && t < b);
  clearTimeout(rubCut);
  if (winHov() && SV() > 0 && !NOANIM() && seg) {
    const pos = seg[2] + t - seg[0];
    if (el.paused || Math.abs(el.currentTime - pos) > 0.25) {
      try {
        el.currentTime = pos;
      } catch (e) {}
      el.volume = cl(0.6 * SV());
      tryPlay(el);
    }
    rubCut = setTimeout(rubSync, (seg[1] - t) * 1000 + 20); // end of this word: on to the next stroke, or quiet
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
onActivate($("wq"), () => replayQuests());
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
onActivate(catEl, () => meow());
function fireToggle() {
  P.fire = !P.fire;
  if (P.fire) SFX.flare();
  sync();
  playSync();
  toast(T(P.fire ? "fireOn" : "fireOff"));
}
$("fp").addEventListener("click", fireToggle);
/* the text box covers the middle of the fireplace: a click on the box still toggles the fire, but only over the fire itself
   (the firebox, as fractions of the stage), so clicks on the box's text elsewhere stay plain clicks; hovering there lights
   the fireplace's outline like hovering the fireplace does */
(function () {
  const box = $("intro"),
    FIREBOX = [0.525, 0.605, 0.145, 0.173], // left, top, width, height
    over = (e) => {
      if (e.target.closest("a,button,[role=button],.lgi")) return false; // links, buttons and the legend's ornaments/candles are their own thing
      const s = $("stage").getBoundingClientRect(),
        x = (e.clientX - s.left) / s.width - FIREBOX[0],
        y = (e.clientY - s.top) / s.height - FIREBOX[1];
      return x >= 0 && x <= FIREBOX[2] && y >= 0 && y <= FIREBOX[3];
    };
  box.addEventListener("click", (e) => over(e) && fireToggle());
  box.addEventListener("mousemove", (e) => {
    const on = over(e);
    box.style.cursor = on ? "pointer" : "";
    box.classList.toggle("fphov", on);
  });
  box.addEventListener("mouseleave", () => box.classList.remove("fphov"));
})();
onActivate($("fp"), () => fireToggle());
$("mplay").onclick = () => {
  P.music = !P.music;
  playSync();
};
$("mprev").onclick = () => setTrack(-1);
$("mnext").onclick = () => setTrack(1);
/* mobile helpers */
