/* writeup videos: remembered positions, dimming, YouTube / Vimeo / mp4 control */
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
  // after the glide, scrolling is switched off — and the video is put back in the middle first, in case the page moved meanwhile
  vdT = setTimeout(() => vdLocked && (vdCenter(sb, true), sb.classList.add("vlock")), NOANIM() ? 0 : 700);
}
/* anything that still scrolls the page while it is dimmed (a dragged scroll bar, a fling that was already moving):
   once the scrolling settles, the video glides back to the middle */
let vdSc;
$("sheet").addEventListener(
  "scroll",
  (e) => {
    if (!vdLocked || !e.target.classList || !e.target.classList.contains("sbody")) return;
    clearTimeout(vdSc);
    vdSc = setTimeout(() => {
      if (!vdLocked || !vidEl || !vidEl.isConnected) return;
      const r = vidEl.getBoundingClientRect(),
        sr = e.target.getBoundingClientRect(),
        bar = e.target.querySelector(".top").offsetHeight,
        mid = sr.top + bar + (sr.height - bar) / 2;
      if (Math.abs(r.top + r.height / 2 - mid) > 6) vdCenter(e.target, NOANIM());
    }, 140);
  },
  true,
);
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
