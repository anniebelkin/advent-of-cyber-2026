/* the opening effects: frost for the easy rooms, a warm glow for the hard ones */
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
/* lite: less frost (no zoom-in behind the writeup: small screens) */
function growFrost(cv, host, dpr, lite) {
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
  let budget = lite ? 2200 : 4800;
  const LEN = lite ? 0.45 : 1; // strand length: shorter when there is no zoom-in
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
  /* each corner's strands start spread along its two edges: one per slot (k + a random bit of it), so they don't pile up */
  corners.forEach(([cx, cy], ci) => {
    const s = heavy[ci],
      m = Math.round((lite ? 5 : 9) * s);
    for (let k = 0; k < m; k++) {
      const along = k % 2 == 0,
        off = Math.pow((k + R()) / m, 1.15) * U * 0.75;
      let x = cx,
        y = cy;
      if (along) x += (cx ? -1 : 1) * off;
      else y += (cy ? -1 : 1) * off;
      const fall = Math.max(0.25, 1 - off / (U * 0.85));
      grow(
        x,
        y,
        Math.atan2(H / 2 - y, W / 2 - x) + (R() - 0.5) * 1.1,
        U * (0.05 + 0.17 * s * R()) * fall * LEN,
        0,
        0,
        (0.75 + R() * 0.35) * dpr,
        0.4 + R() * 0.3,
      );
    }
  });
  /* a few short strands along the edges, spaced around the frame */
  const ne = lite ? 4 : 10;
  for (let k = 0; k < ne; k++) {
    const e = k % 4,
      v = (Math.floor(k / 4) + 0.2 + R() * 0.6) / Math.ceil(ne / 4),
      x = e < 2 ? v * W : e == 2 ? 0 : W,
      y = e >= 2 ? v * H : e == 0 ? 0 : H;
    grow(x, y, Math.atan2(H / 2 - y, W / 2 - x) + (R() - 0.5) * 0.9, U * (0.03 + 0.05 * R()) * LEN, 1, 0, 0.9 * dpr, 0.4);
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
function iceCorners(lite) {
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
  growFrost(cv, f, dpr, lite);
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
      m.classList.add("zoomed"); // the cabin behind is zoomed and blurred: the writeup may stay more see-through (css/writeup.css)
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
    iceCorners(small); // no zoom-in on small screens: less frost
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
