/* sideways exploration: touch swipe, arrow buttons and keys, mouse drag */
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
