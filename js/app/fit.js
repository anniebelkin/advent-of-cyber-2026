/* fitting to the screen, hover hints, the resize cover, the phone orientation lock */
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
    avail = Math.min(innerWidth, r.right, Math.max(0, r.left) + ($("hbtn").offsetWidth || COARSE ? 1e9 : $("intro").offsetWidth || 1e9)) - Math.max(0, r.left),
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
/* room names are English: isolate them so they sit in one piece inside a Hebrew (right-to-left) line */
const ISO = (s) => "⁨" + s + "⁩";
function hvText(e) {
  const o = e.closest(".orn[data-i]");
  if (o) {
    const i = +o.dataset.i;
    return `${T("wRoom")} ${i}: ${ISO(NAMES[i])} · ${T(["hvL", COARSE ? "hvRm" : "hvR", "hvW"][S[i]])}`;
  }
  const c = e.closest(".cdl[data-hard]");
  if (c) {
    const k = +c.dataset.hard;
    return `${ISO(HN[k])} · ${T(["hvL", COARSE ? "hvRm" : "hvR", "hvW"][H[k]])}`;
  }
  if (e.closest("#dre,#dreimg")) return H[9] ? `${ISO(HN[9])} · ${T(H[9] == 1 ? (COARSE ? "hvRm" : "hvR") : "hvD")}` : `${T("wHard")} 10 · ${T("hvL")}`;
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
  const tinyNow = () => !COARSE && (innerWidth < 300 || innerHeight < 230);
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
  /* a video going full screen and back resizes the page too: no cover. The resize comes just before this event (same frame,
     before anything is painted), so the cover it raised is taken down here, and the settling resizes after it are ignored */
  const fsChange = () => {
    back = Date.now() + 1500;
    if (!ld.dataset.rz || ld.classList.contains("tiny")) return;
    clearTimeout(t);
    delete ld.dataset.rz;
    ld.style.transition = "none";
    ld.classList.add("out");
    void ld.offsetWidth;
    ld.style.transition = "";
  };
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, fsChange));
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
  if (COARSE && screen.orientation && screen.orientation.lock) screen.orientation.lock("portrait").catch(() => {});
} catch (e) {}

/* the text box always starts at the top, where the title is */
(function () {
  const ib = document.getElementById("intro"),
    top = () => ib && (ib.scrollTop = 0);
  document.addEventListener("cabin-shown", top);
  addEventListener("load", top);
  [200, 900, 1800].forEach((ms) => setTimeout(top, ms));
})();
