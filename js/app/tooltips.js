/* room links, the 'click again to open' tooltip, hover tips and the Discord card */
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
  if (e.type == "click") return void (COARSE && !c.matches("img.zoom") && toast(tx));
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
  ic.addEventListener("click", () => (isOn() && COARSE ? hide(1) : show()));
  ic.addEventListener("keydown", (e) => {
    if (isActKey(e)) e.preventDefault(), isOn() ? hide(1) : show();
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
