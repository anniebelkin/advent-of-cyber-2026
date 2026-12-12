/* the writeup sheet: the ☰ jump menu, opening and closing */
/* ---------- jump between sections: the ☰ button in the writeup bar lists the main sections and the writeup's parts ---------- */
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

/* where the reader is in the open writeup, so a change of language keeps the place: the folding section at the top of
   the view (counted in page order, the same in both languages), how far into it, and which sections are folded */
const SECS = "details.msec, details.sec";
function wuPlace() {
  const sb = $("sheet").querySelector(".sbody");
  if (!sb || !sb.scrollTop) return null;
  const line = sb.querySelector(".top").getBoundingClientRect().bottom,
    secs = [...sb.querySelectorAll(SECS)];
  let k = -1;
  secs.forEach((d, i) => d.getClientRects().length && d.getBoundingClientRect().top <= line && (k = i));
  const r = k < 0 ? null : secs[k].getBoundingClientRect();
  return { top: sb.scrollTop, n: secs.length, open: secs.map((d) => d.open), k, f: r ? (line - r.top) / Math.max(1, r.height) : 0 };
}
function wuGoPlace(p) {
  const sb = $("sheet").querySelector(".sbody"),
    secs = [...sb.querySelectorAll(SECS)];
  if (secs.length != p.n || p.k < 0) return void (sb.scrollTop = p.top); // not the same outline: keep the same distance at least
  secs.forEach((d, i) => (d.open = p.open[i]));
  const d = secs[p.k],
    put = () => (sb.scrollTop += d.getBoundingClientRect().top + p.f * d.getBoundingClientRect().height - sb.querySelector(".top").getBoundingClientRect().bottom);
  put();
  /* pictures above may still be loading and push the text down: hold the place until the reader scrolls */
  let hold = true;
  const quit = () => (hold = false);
  ["wheel", "pointerdown", "touchstart", "keydown"].forEach((ev) => sb.addEventListener(ev, quit, { once: true, passive: true }));
  sb.addEventListener("load", () => hold && put(), true);
  setTimeout(quit, 3000);
}

/* writeup */
let cur = 0,
  opener,
  curHard = false;
/* opens the writeup (markdown from content/writeups) of easy room i, or of hard room i when hd is true; it follows the page language.
   i == "guide" opens the reader's guide (content/writeups/tutorial.md), from the legend's "Ready" ornament (hd: its candle). */
function openW(i, _, hd, src) {
  const wasOpen = $("modal").classList.contains("on"),
    place = wasOpen && i === cur && (hd === undefined || hd === curHard) ? wuPlace() : null; // the same writeup again (a new language)
  cur = i;
  if (hd !== undefined) curHard = hd;
  const guide = i == "guide",
    hard = curHard,
    room = guide ? CONTENT.guide : hard ? CONTENT.hard[i - 1] : CONTENT.aoc[i];
  let lg = P.lang;
  if (!room.md[lg] && (room.md.en || room.md.he)) lg = room.md.en ? "en" : "he"; // this writeup doesn't exist in the page language yet
  if (!wasOpen) opener = src || document.activeElement;
  const title = (lg == "he" && room.he) || room.title,
    ui = {
      hint: T("wHint"),
      ans: T("wAns"),
      vid: T("wVid"),
      dim: T("vdimBtn"),
      restart: T("vRestart"),
      prev: T("prev"),
      next: T("next"),
    };
  vidSet(null);
  tocClose();
  $("sheet").dir = lg == "he" ? "rtl" : "ltr";
  $("sheet").className = "sheet" + (hard ? " hard" : "");
  $("sheet").innerHTML =
    `<div class="sbody"><div class="top"><span class="tl"><button id="wtoc" aria-label="${T("toc")}" title="${T("toc")}" aria-haspopup="true" aria-expanded="false">${TOC_IC}</button><button id="wth" aria-label="${T("wTheme")}" title="${T("wTheme")}">${hard ? CANDLE : BULB}</button><button id="wmu" class="${mMute && P.sfxMute ? "muted" : ""}${P.muteW ? " dis" : ""}" aria-label="${T("wMute")}" title="${T("wMute")}">${SPK}</button></span><span class="tr"><a class="tbtn" href="${guide ? CONTENT.event : roomUrl(i, hard)}" target="_blank" rel="noopener">${guide ? T("aocbtn") : T("wOpen")}</a><span class="flags">${flagBtns(P.lang, room.md.en || room.md.he ? { en: !room.md.en, he: !room.md.he } : {})}</span><button id="cx" aria-label="${T("close")}" title="${T("close")}">✕</button></span></div><h2 id="wtitle">${guide ? "" : `${hard ? T("wHard") : T("wRoom")} ${i}: `}${MD.esc(title)}</h2>${wuBody(room, lg, ui)}</div>`;
  wuInit($("sheet"));
  vdUI();
  $("modal").classList.add("on");
  document.body.classList.add("wopen");
  $("view").inert = true; // the cabin behind stays out of reach of Tab and screen readers while the writeup is open
  if (P.muteW) A.music.pause(), plrUI();
  if (openP) showPanel(openP);
  $("cx").focus({ preventScroll: !!place });
  if (place) wuGoPlace(place);
  if (!wasOpen) openFx(src);
}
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
    m.classList.remove("on", "zoomed");
    document.body.classList.remove("wopen");
    $("view").inert = false;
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

/* the writeup is a modal dialog: Tab and Shift+Tab go round its own buttons and links (and only the image viewer's
   while that is open), never out to the cabin behind it */
const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), summary, video[controls], iframe, [tabindex]:not([tabindex="-1"])';
document.addEventListener("keydown", (e) => {
  if (e.key != "Tab" || e.altKey || e.ctrlKey || e.metaKey || !$("modal").classList.contains("on")) return;
  const lb = $("lbox"),
    box = lb.hidden ? $("sheet") : lb,
    vdx = lb.hidden && $("vdim").classList.contains("on") ? [$("vdim").querySelector(".vdx")] : [],
    fs = [...box.querySelectorAll(FOCUSABLE), ...vdx].filter((el) => el.getClientRects().length && !el.closest("[inert], [hidden], .fh"));
  if (!fs.length) return;
  const k = fs.indexOf(document.activeElement),
    first = fs[0],
    last = fs[fs.length - 1];
  if (k < 0 || (e.shiftKey && k == 0) || (!e.shiftKey && k == fs.length - 1)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
});
