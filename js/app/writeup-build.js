/* opening rooms, the writeup's icons and its layout (Overview, Writeup, Wrap-up) */
/* a room's title in language lg; a side room's "SQ2: " prefix goes, as "Side room 2" already says it */
const roomTitle = (room, lg, hard) => {
  const t = (lg == "he" && room.he) || room.title;
  return hard ? t.replace(/^SQ\s*\d+\s*[:\-–]\s*/i, "") : t;
};
function clickH(k, el) {
  if (H[k] == 2) SFX.glass();
  if (k == 9 && H[9] == 1 && dr && !dr.one) dr.one = performance.now();
  if (H[k]) openW(k + 1, null, true, el); // out rooms without a writeup open too: the room details + "in progress"
  else toast(T("lockedH", k + 1));
}
function click(i, el) {
  if (S[i] == 2) SFX.glass();
  if (S[i]) openW(i, null, false, el); // out rooms without a writeup open too: the room details + "in progress"
  else toast(T("locked", i));
}
/* the legend's "Ready" ornament opens the reader's guide; the "Ready" candle opens it too, in the hard writeups' design */
function openGuide(el, hard) {
  if (!hard) SFX.glass();
  openW("guide", null, hard, el);
}
[["lgw", false], ["lgwh", true]].forEach(([id, hard]) => {
  $(id).addEventListener("click", (e) => openGuide(e.currentTarget, hard));
  onActivate($(id), (e) => openGuide(e.currentTarget, hard));
});
$("orns").addEventListener("click", (e) => {
  const b = e.target.closest(".orn");
  if (b) click(+b.dataset.i, b);
});
function cact(e) {
  const t = e.target.closest("[data-hard]");
  if (!t) return;
  if (e.type == "keydown" && !isActKey(e)) return;
  e.preventDefault();
  clickH(+t.dataset.hard, t);
}
$("ov").addEventListener("click", cact);
$("ov").addEventListener("keydown", cact);
/* ---------- the writeup sheet's icons: ☰ jump menu, 🔊 mute, theme switch ---------- */
const TOC_IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>';
const SPK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z" fill="currentColor" fill-opacity=".25"/><g class="sp-on"><path d="M15.5 9a4 4 0 010 6M18 6.500a7.500 7.500 0 010 11"/></g><g class="sp-off"><path d="M16 9.500l5 5M21 9.500l-5 5"/></g></svg>';
/* theme switch in a writeup: a light bulb (easy rooms) or a candle (hard rooms) — lit in light mode, out in dark mode */
const IC = (inner) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`,
  BULB =
    IC('<g class="ic-on"><path d="M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z" fill="#ffd36b" stroke="#c98a10"/><path d="M9.5 19.5h5M10.5 22h3" stroke="#c98a10"/><path d="M12 .6v1M3.2 4.2l.8.8M20.8 4.2L20 5M1.2 11h1M21.8 11h1" stroke="#ffb347"/></g>') .replace("</svg>", "") +
    '<g class="ic-off"><path d="M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z"/><path d="M9.5 19.5h5M10.5 22h3"/></g></svg>',
  CANDLE =
    IC('<g class="ic-on"><path d="M12 1.5c1.9 2.4 3 4 3 5.4a3 3 0 11-6 0c0-1.4 1.1-3 3-5.4z" fill="#ffb347" stroke="#e07b00"/><path d="M12 9.5v2" stroke="#6b4a20"/></g>').replace("</svg>", "") +
    '<g class="ic-off"><path d="M12 11.5v-2" /><path d="M12 7c-1.4-1 1.4-2.2 0-3.8M14.6 6.6c-1-.8 1-1.8 0-3" opacity=".6"/></g><path d="M8 11.5h8V21H8z" fill="rgba(255,236,190,.28)"/><path d="M6 21.5h12"/></svg>';

/* ---------- writeup layout: title + divider, Overview (meta from rooms.json), Video Walkthrough, Writeup (detail filter), Wrap-up ---------- */
const DIFF = ["info", "easy", "medium", "hard", "insane"],
  KINDS = ["notes", "tldr", "q-room", "q-other", "hints"],
  SVG = (p, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`,
  CT_IC = {
    website: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.6h.01M9.3 6.6h.01M12 9v11"/>',
    vm: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 8l2.5 2L7 12M11.5 12h4"/>',
    file: '<path d="M20.5 11.5l-8.4 8.4a5 5 0 01-7-7L13.6 4.4a3.4 3.4 0 014.8 4.8L9.9 17.7a1.7 1.7 0 01-2.4-2.4l7.8-7.8"/>',
    network: '<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="19" r="2.4"/><circle cx="19" cy="19" r="2.4"/><path d="M12 7.4v4.1M12 11.5L6.6 17.2M12 11.5l5.4 5.7"/>',
    cloud: '<path d="M7 18.5a4.5 4.5 0 01-.6-9A6 6 0 0118 9a4.75 4.75 0 01-.5 9.5z"/>',
    agent: '<rect x="4" y="7" width="16" height="11" rx="3"/><path d="M12 7V4.5M10.5 4h3M9 21l2.5-3M9.5 12h.01M14.5 12h.01M10 15h4"/>',
  },
  SHIELD = '<path d="M12 2.8l7.5 3v5.4c0 4.6-3.1 8.2-7.5 10-4.4-1.8-7.5-5.4-7.5-10V5.8z"/>',
  DIVIDER = (k) => `<img class="wdiv wd-${k}" src="content/img/dividers/aoc-${k}.webp" alt="" aria-hidden="true" data-fit>`;
/* ---------- room-detail icons: the Overview's chips, also usable inside the text ({diff:easy} {team:red} {icon:vm} {tag:web} {ui:menu}, see js/markdown.js) ---------- */
/* bare: just the colored symbol, without its text (for :::legend rows) */
function chipDiff(d, bare) {
  const bars = [0, 1, 2, 3, 4].map((k) => `<rect x="${k * 4.2}" y="${12 - k * 3}" width="3" height="${4 + k * 3}" rx="1"${k <= d ? ' class="on"' : ""}/>`).join(""),
    name = `${T("mDiff")}: ${T("d_" + DIFF[d])}`;
  return bare
    ? `<span class="mbare mdiff d-${DIFF[d]}" aria-label="${name}">${SVG(bars, "0 0 20 16")}</span>`
    : `<span class="mchip mdiff d-${DIFF[d]}" tabindex="0" data-tip="${name}">${SVG(bars, "0 0 20 16")}<span>${T("d_" + DIFF[d])}</span></span>`;
}
const chipTeam = (team, bare) =>
    bare
      ? `<span class="mbare mteam t-${team}" aria-label="${T("team_" + team)}">${SVG(SHIELD)}</span>`
      : `<span class="mchip mteam t-${team}">${SVG(SHIELD)}<span>${T("team_" + team)}</span></span>`,
  chipCt = (c, attr = "") => `<span class="mci"${attr} tabindex="0" data-tip="${T("ct_" + c)}" aria-label="${T("ct_" + c)}">${SVG(CT_IC[c])}</span>`,
  chipTag = (t) => `<span class="tag">#${MD.esc(String(t))}</span>`;
/* {ui:…}: the writeup's own buttons, drawn small (top bar and video bar) */
const UI_IC = {
  menu: () => `<span class="mui">${TOC_IC}</span>`,
  theme: () => `<span class="mui mth">${curHard ? CANDLE : BULB}</span>`, // as in the top bar: a candle in the hard design
  sound: () => `<span class="mui msp">${SPK}</span>`,
  lang: () => `<span class="mui mfl">${FLAG.en}</span>`,
  open: () => `<span class="mui mtx">↗</span>`,
  close: () => `<span class="mui mtx">✕</span>`,
  dim: () => `<span class="mui">${MD.MOON}</span>`,
  restart: () => `<span class="mui">${MD.RESTART}</span>`,
};
/* {kind:value} → its icon ("" when the value is unknown: the markdown then keeps the text as written) */
const CHIP = {
  diff: (v, bare) => (DIFF.includes(v) ? chipDiff(DIFF.indexOf(v), bare) : ""),
  team: (v, bare) => (TEAMC[v] ? chipTeam(v, bare) : ""),
  icon: (v) => (CT_IC[v] ? chipCt(v) : ""),
  tag: (v) => chipTag(v),
  ui: (v) => (UI_IC[v] ? UI_IC[v]() : ""),
};
MD.chip = (k, v, bare) => (CHIP[k] ? CHIP[k](v, bare) : "");
function metaBar(room) {
  const parts = [],
    d = DIFF.indexOf(lc(room.difficulty)),
    team = lc(room.team),
    ct = (Array.isArray(room.content) ? room.content : []).map(lc).filter((c) => CT_IC[c]),
    tags = (Array.isArray(room.tags) ? room.tags : []).filter(Boolean);
  if (d >= 0) parts.push(chipDiff(d));
  if (TEAMC[team]) parts.push(chipTeam(team));
  if (ct.length) parts.push(`<span class="mcont" role="list" aria-label="${T("mContent")}">${ct.map((c) => chipCt(c, ' role="listitem"')).join("")}</span>`);
  if (tags.length) parts.push(`<span class="mtags" aria-label="${T("mTags")}">${tags.map(chipTag).join("")}</span>`);
  return parts.length ? `<div class="meta">${parts.join("")}</div>` : "";
}
/* the "Answers only" checkbox sits on the Writeup heading's line, at the far end */
const WU_ANS = () => `<label class="wck wmode"><input type="checkbox" class="wans"><i aria-hidden="true"></i><span>${T("wAns1")}</span></label>`,
  WU_EMPTY = () => `<p class="wempty" hidden>${T("wEmpty")}</p>`;
const SEC = (key, title, body, open, extra = "") =>
  `<details class="sec l1 msec m-${key}"${open ? " open" : ""}><summary><h3 class="h1">${title}</h3>${extra}</summary><div class="sc">${body}</div></details>`;
/* the Overview is short and always shown: no heading, no folding */
const OVERVIEW = (body) => `<div class="msec m-overview">${body}</div>`;
/* the room's walkthrough video (rooms.json "video") closes the Overview */
const ovVideo = (room) => (room.video ? `<div class="ovid">${MD.video(room.video, T("sVideo"), T("vdimBtn"), T("vRestart"))}</div>` : "");
/* the writeup body for room (lg = language of the markdown) */
function wuBody(room, lg, ui) {
  if (!room.md[lg]) {
    const meta = metaBar(room),
      wip = (k) => `<p class="wwip">${T(k)}</p>`,
      out = [OVERVIEW((meta || wip("wipOv")) + ovVideo(room))];
    out.push(SEC("writeup", T("sWriteup"), wip("wipW"), true), SEC("wrapup", T("sWrapup"), wip("wipWr"), true));
    return DIVIDER("title") + out.join(DIVIDER("section"));
  }
  const doc = MD.parse(room.md[lg], ui),
    ov = doc.sections.find((s) => s.key == "overview"),
    out = [OVERVIEW(metaBar(room) + (ov ? ov.html : "") + ovVideo(room))];
  for (const s of doc.sections)
    if (s.key != "overview")
      out.push(
        SEC(
          s.key,
          s.key == "writeup" ? T("sWriteup") : s.key == "wrapup" ? T("sWrapup") : MD.inline(s.title),
          (s.key == "writeup" ? WU_EMPTY() : "") + s.html,
          true,
          s.key == "writeup" ? WU_ANS() : "",
        ),
      );
  return DIVIDER("title") + out.join(DIVIDER("section"));
}
