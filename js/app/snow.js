/* snow behind the glass, the twinkling Christmas lights and the small toast message */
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
