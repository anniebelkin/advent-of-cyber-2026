/* inside a writeup: card stacks, hints, the 'Answers only' filter, tables, images and the lightbox */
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
/* the reader's guide shows everything: its checkbox is only there to be explained, so it stays off and can't be clicked */
const wansOn = () => P.wans && cur != "guide";
const wuOn = () => new Set(wansOn() ? ["q-room"] : KINDS);
const wuMenuSync = (w) => {
  const b = w.querySelector(".wans");
  b.checked = wansOn();
  b.disabled = cur == "guide";
  b.closest(".wck").classList.toggle("off", b.disabled);
};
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
      if (st.parentElement.closest("[data-k]")) return; // inside a tagged block (a framed note): it shows or hides with that block, its cards aren't tagged one by one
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
/* the small "⤢ Click to expand" pill shared by tables and images (hover: it lifts and the arrow grows) */
const XBTN = (cls, ic, label) => `<button class="xbtn ${cls}" type="button"><i aria-hidden="true">${ic}</i>${label}</button>`;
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
  /* the tables' "⤢ Click to expand" button, at the image's bottom center (pinned to the image, also side by side) */
  let ic = img.nextElementSibling;
  if (!(ic && ic.classList.contains("wzi"))) ic = null;
  if (!z) return ic && ic.remove();
  if (!ic) img.insertAdjacentHTML("afterend", XBTN("wzi", "⤢", T("tExpand"))), (ic = img.nextElementSibling);
  img.parentElement.classList.add("wzp");
  ic.style.left = img.offsetLeft + img.offsetWidth / 2 + "px";
  ic.style.top = img.offsetTop + img.offsetHeight + "px";
}
/* re-measures tables and images in el (the sheet, or a card/section that just appeared) */
function wuFit(el) {
  el.querySelectorAll(".tw").forEach((tw) => {
    if (!tw.querySelector(".tex"))
      tw.insertAdjacentHTML("afterbegin", `${XBTN("tex", "⤢", T("tExpand"))}${XBTN("tcl", "⤡", T("tCollapse"))}`);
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
  sheet.querySelectorAll(".cpy").forEach((b) => (b.title = T("copy"), b.setAttribute("aria-label", T("copy")))); // the copy buttons speak the page language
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
    /* "Answers only" lives in the Writeup's <summary>: a click on it ticks the box and never folds the section */
    if ((b = t.closest("summary .wck")) && t.tagName != "INPUT") {
      e.preventDefault();
      const c = b.querySelector("input");
      if (!c.disabled) (c.checked = !c.checked), c.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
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
    if ((b = t.closest(".wzi"))) return lbOpen(b.previousElementSibling);
  });
  sh.addEventListener("change", (e) => {
    if (!e.target.classList || !e.target.classList.contains("wans")) return;
    P.wans = e.target.checked;
    wuFilter(sh);
  });
  sh.addEventListener("keydown", (e) => {
    const t = e.target;
    if (isActKey(e) && t.matches && t.matches("img.wimg.zoom")) return e.preventDefault(), lbOpen(t);
    if (isActKey(e) && t.matches && t.matches(".tw.fit")) return e.preventDefault(), t.click();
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
    if (e.pointerType == "mouse" && String(getSelection()).trim()) return; // the mouse was selecting text, not swiping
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
