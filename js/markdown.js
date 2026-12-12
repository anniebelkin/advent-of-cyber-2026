/*
 * Markdown renderer for the writeups (content/writeups/*.md). The full authoring guide is content/README.md and a
 * demo of every element is content/writeups/tutorial.md (the reader's guide). In short:
 *   # Overview / # Writeup / # Wrap-up     the main sections (English keywords in every language); other # headings = extra sections
 *   ## / ###            headings that fold their section (not inside cards or hints)
 *   > **TL;DR:** …      call-out (TL;DR box)
 *   | a | b |           table (header row, then a |---|---| line; cells may hold inline markdown)
 *   - item / 1. item    lists             ```code```        code block with a copy button
 *   - `cmd` what it does   (every item like this) → two columns: commands | what they do
 *   **bold** *italic* `code` [text](url)
 *   ![alt](path)        image; a path without http or / is read from content/img/; after it, {fit} turns off click-to-zoom
 *                       and {300} / {300px} / {50%} sets its width ({fit 300} both); a smaller image still opens full size on click
 *   @video <url>        YouTube / Vimeo / .mp4
 *   {diff:easy} {team:red} {icon:vm} {tag:web}   the same chips the Overview shows (drawn by js/app/writeup-build.js through MD.chip)
 *   {ui:menu|theme|sound|lang|open|close|dim|restart}   the writeup's own buttons, as small icons
 *   :::legend  ### Group title  {diff:easy} Easy  …  +++  next group  :::   a compact map-style legend: one small box per group,
 *                                each row = an icon (bare, without its text) + a label
 *   :::question [extra] [title]   question text … answer: … hint: … (any number of hints)   :::
 *                                 no word = a room question ("Answers only" keeps just those); extra (or exercise / other /
 *                                 bonus) = any other question. The rest of the line is an optional title shown above it.
 *   :::cards  card 1  +++  card 2  :::   card stack (nestable)
 *   :::tip / :::eggs / :::followup [width]  …  :::   a note in a painted frame (Sweet Tip / Christmas Eggs? / Follow Up!)
 * <!-- comments --> never show on the site.
 * Containers start with 3 or more colons and end on a line of colons alone; more colons only help the eye when nesting.
 * Answers holding a flag (THM{…}) show it with stars until the end of 2026 (only _ - . stay visible); the .md files keep the full flag.
 * Everything is HTML-escaped first; only http(s), mailto and relative links/images are allowed.
 */
const MD = (() => {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const safe = (u) => (/^(https?:|mailto:|\/|\.{1,2}\/|#|[\w-]+\/)/i.test(u.trim()) ? esc(u.trim()) : "#");
  /* image paths: "aoc-02/shot.webp" means content/img/aoc-02/shot.webp */
  const imgSrc = (u) => safe(/^(https?:|\/|\.{1,2}\/|content\/)/i.test(u.trim()) ? u : "content/img/" + u.trim());
  const COPY =
    '<button class="cpy" type="button" aria-label="Copy" title="Copy"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg></button>';

  /* an image: ![alt](path) with an optional {…} after it: fit (never opens full size) and/or a width, 300 / 300px / 50% */
  const IOPT = String.raw`\{(?:fit|\d{1,4}(?:px|%)?)(?:\s+(?:fit|\d{1,4}(?:px|%)?))?\}`,
    IMG = new RegExp(String.raw`!\[([^\]]*)\]\(([^)\s]+)\)(${IOPT})?`, "g"),
    IMG1 = new RegExp(String.raw`^!\[[^\]]*\]\([^)\s]+\)(${IOPT})?\s*$`), // a line that is just one image
    IMGS = new RegExp(String.raw`^(\s*!\[[^\]]*\]\([^)]+\)(${IOPT})?)+\s*$`); // a line of images only

  function inline(text) {
    const keep = [];
    let s = esc(text).replace(/`([^`]+)`/g, (_, c) => `\u0000${keep.push(`<code class="ic">${c}</code>`) - 1}\u0000`);
    s = s
      .replace(IMG, (_, a, u, o = "") => {
        const w = o.match(/(\d{1,4})(px|%)?/),
          size = w ? ` style="width:${Math.min(+w[1], w[2] == "%" ? 100 : 2000)}${w[2] || "px"};max-width:100%" data-w` : "";
        return `<img class="wimg" src="${imgSrc(u)}" alt="${a}" loading="lazy"${/fit/.test(o) ? " data-fit" : ""}${size}>`;
      })
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${safe(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`)
      .replace(/\{(diff|team|icon|tag|ui):([\w-]+)\}/g, (m, k, v) => (api.chip && api.chip(k, k == "tag" ? v : v.toLowerCase())) || m)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<i>$2</i>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, n) => keep[+n]);
  }

  /* videos report play / pause to the page (js/app/writeup-video.js silences the cabin and dims around them) */
  /* YouTube starts as its thumbnail + a play button; clicking it loads the player and starts it (js/app/writeup-video.js) */
  const PLAY = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M26 20l20 12-20 12z"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';
  const RESTART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8 8.3 8.3 0 00-5.7 2.3L4 8.5"/><path d="M4 4v4.5h4.5"/></svg>';
  /* under a video: "from the start" and the "dim while playing" switch (js/app/writeup-video.js keeps it in step with ⚙ Settings) */
  function video(url, label, dim, restart) {
    url = (url || "").trim();
    let m;
    const bar = () =>
      dim || restart
        ? `<div class="vbar">${restart ? `<button type="button" class="vdt vrs">${RESTART}<span>${esc(restart)}</span></button>` : ""}${
            dim ? `<button type="button" class="vdt vdm" aria-pressed="true">${MOON}<span>${esc(dim)}</span></button>` : ""
          }</div>`
        : "";
    if ((m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{6,})/)))
      return `<div class="vid vyt" data-yt="${m[1]}"><button type="button" class="vplay" aria-label="▶ ${esc(label)}"><img src="https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg" alt="" loading="lazy">${PLAY}</button></div>${bar()}`;
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return `<div class="vid"><iframe src="https://player.vimeo.com/video/${m[1]}?api=1" title="${esc(label)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>${bar()}`;
    if (/\.(mp4|webm)(\?.*)?$/i.test(url)) return `<div class="vid"><video src="${safe(url)}" controls preload="metadata"></video></div>${bar()}`;
    return `<div class="vid"><div class="vph"><i>▶</i><br>${esc(label)}</div></div>`;
  }

  /* flags stay hidden on the site while the event year lasts (local time); after 01.01.2027 they show in full */
  const REDACT = new Date() < new Date(2027, 0, 1);
  const FLAG = /THM\{[^}]*\}/g;
  function answer(ans) {
    if (REDACT && FLAG.test(ans)) {
      FLAG.lastIndex = 0;
      const hid = ans.replace(FLAG, (f) => "THM{" + f.slice(4, -1).replace(/[^_.-]/g, "*") + "}"); // the shape stays: _ - . show
      return `<div class="cw rd"><code tabindex="0" data-rd="1">${esc(hid)}</code></div>`; // no copy button: there is nothing to copy
    }
    FLAG.lastIndex = 0;
    return `<div class="cw"><code>${esc(ans)}</code>${COPY}</div>`;
  }

  /* ---------- containers: ":::name args" … ":::" (any nesting; code fences are skipped) ---------- */
  const OPEN = /^(:{3,})\s*([\w-]+)\s*(.*)$/,
    CLOSE = /^:{3,}\s*$/;
  /* from the opening line at index i, returns the index of its closing line (or the end) */
  function blockEnd(lines, i) {
    let depth = 0,
      code = false;
    for (let j = i; j < lines.length; j++) {
      const l = lines[j];
      if (/^```/.test(l)) code = !code;
      if (code) continue;
      if (OPEN.test(l)) depth++;
      else if (CLOSE.test(l) && --depth == 0) return j;
    }
    return lines.length;
  }
  /* splits a container's lines at top-level lines matching re (used for +++ between cards) */
  function splitTop(lines, re) {
    const parts = [[]];
    let depth = 0,
      code = false;
    for (const l of lines) {
      if (/^```/.test(l)) code = !code;
      if (!code) {
        if (OPEN.test(l)) depth++;
        else if (CLOSE.test(l)) depth--;
        else if (depth == 0 && re.test(l)) {
          parts.push([]);
          continue;
        }
      }
      parts[parts.length - 1].push(l);
    }
    return parts;
  }

  /* card stack: the page script (js/app/writeup-parts.js) adds sliding, swiping and the arrows' behaviour */
  function stack(cards, ctx, extra = "") {
    const d = ctx.depth || 0;
    return (
      `<div class="stack${extra}" data-depth="${d}"><div class="sv"><div class="st">` +
      cards.map((c) => `<div class="card"${c.hidden ? " hidden" : ""}>${c.html}</div>`).join("") +
      `</div></div><div class="cnav"><button class="sp" type="button" aria-label="${esc(ctx.ui.prev)}">‹</button><span class="cct"></span><button class="sn" type="button" aria-label="${esc(ctx.ui.next)}">›</button></div></div>`
    );
  }

  /* :::question [kind] [title]: the first word picks the kind only when it is one of these; the rest is the title */
  const QT = { room: "room", extra: "other", exercise: "other", ex: "other", other: "other", bonus: "other" };
  function question(args, lines, ctx) {
    const m = (args || "").trim().match(/^(\S+)\s*(.*)$/) || ["", "", ""],
      t = QT[m[1].toLowerCase()] || "room",
      title = (QT[m[1].toLowerCase()] ? m[2] : (args || "").trim()).trim(),
      q = [],
      hints = [];
    let ans = "",
      cur = q;
    for (const l of lines) {
      let m;
      if ((m = l.match(/^answer:\s*(.*)$/i))) (ans = m[1].trim()), (cur = null);
      else if ((m = l.match(/^hint:\s*(.*)$/i))) hints.push((cur = [m[1]]));
      else if (cur) cur.push(l);
    }
    const inner = { ...ctx, kinds: false, fold: false, depth: (ctx.depth || 0) + 1 };
    return (
      `<div class="q q-${t}"${ctx.kinds ? ` data-k="q-${t}"` : ""}>${title ? `<span class="qtag">${inline(title)}</span>` : ""}<div class="qtext">${blocks(q, inner)}</div>` +
      (ans || hints.length
        ? `<div class="qa">${ans ? `<details class="ans"><summary>${esc(ctx.ui.ans)}</summary>${answer(ans)}</details>` : ""}` +
          (hints.length ? `<button class="hbtn" type="button" data-total="${hints.length}">💡 <span>${esc(ctx.ui.hint)}</span> <small></small></button>` : "") +
          `</div>`
        : "") +
      (hints.length ? `<div class="hstack" hidden>${stack(hints.map((h, n) => ({ html: `<div class="hn">💡 ${esc(ctx.ui.hint)} ${n + 1}</div>` + blocks(h, inner), hidden: true })), inner, " hints")}</div>` : "") +
      `</div>`
    );
  }

  /* tables: "| a | b |" rows; a "|" inside `code` does not split a cell */
  const TSEP = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;
  function cells(row) {
    const out = [];
    let cur = "",
      code = false;
    for (const ch of row.trim().replace(/^\|/, "").replace(/\|$/, "")) {
      if (ch == "`") code = !code;
      if (ch == "|" && !code) out.push(cur.trim()), (cur = "");
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  /* framed notes: :::tip · :::eggs · :::followup [width] — a note inside a painted frame. The decorations are two strips
     (content/img/borders/<kind>_top.png and _bottom.png) pinned to the top and bottom; the frame line between them is css
     (candy sides, ice, gold), so the note grows with its text and the art never stretches. A note holding just one image
     becomes a picture frame: the image fills the frame, and any text in the note goes over it (the image still opens on click). width: 420 / 420px / 80% (default in the css) */
  const BNOTE = { tip: "tip", cheatsheet: "tip", eggs: "eggs", easter: "eggs", followup: "followup", "follow-up": "followup", follow: "followup" },
    BN_LABEL = { tip: "Sweet cheat sheet", eggs: "Christmas eggs", followup: "Follow up" };
  function bnote(kind, args, body, inner, K) {
    const m = args.match(/^(\d{2,4})(px|%)?$/),
      w = m ? ` style="--bw:${Math.min(+m[1], m[2] == "%" ? 100 : 2000)}${m[2] || "px"}"` : "",
      isImg = (l) => IMG1.test(l.trim()),
      imgs = body.filter(isImg),
      pic = imgs.length == 1, // one image: a picture frame; any other lines go over the picture as a caption
      rest = body.filter((l) => !isImg(l)),
      cap = rest.some((l) => l.trim()) ? `<div class="bncap">${blocks(rest, { ...inner, kinds: false })}</div>` : "",
      inside = pic ? `<figure class="mf">${inline(imgs[0].trim())}</figure>${cap}` : blocks(body, { ...inner, kinds: false }),
      strip = (p) => `<img class="bnd b${p[0]}" src="${imgSrc(`borders/${kind}_${p}.png`)}" alt="" aria-hidden="true" loading="lazy">`;
    return `<aside class="bnote bn-${kind}${pic ? " pic" : ""}"${w}${K("notes")} aria-label="${BN_LABEL[kind]}"><div class="bnf" aria-hidden="true"></div><div class="bnc">${inside}</div>${strip("top")}${strip("bottom")}</aside>`;
  }

  /* :::legend: groups split by +++; a heading line is the group's title; every other line is "<icon> label",
     ("- label" = a note without an icon, shown at the bottom of the box), where <icon> is a {diff:…} {team:…} {icon:…} {tag:…} token (shown bare), `code`, or any one word / emoji */
  function legend(body, ctx, K) {
    const icon = (t) => {
      const m = t.match(/^\{(diff|team|icon|tag|ui):([\w-]+)\}$/);
      return (m && api.chip && api.chip(m[1], m[1] == "tag" ? m[2] : m[2].toLowerCase(), true)) || inline(t);
    };
    /* a group (between +++ lines) is one column; each "###" in it starts a box, stacked under the previous one */
    const col = (ls) => {
      const boxes = [[]];
      for (const l of ls) {
        if (/^#{1,6}\s+/.test(l) && boxes[boxes.length - 1].some((x) => /^#{1,6}\s+/.test(x))) boxes.push([]);
        boxes[boxes.length - 1].push(l);
      }
      return boxes.length > 1 ? `<div class="wlgc">${boxes.map(box).join("")}</div>` : box(ls);
    };
    const box = (ls) => {
      let title = "";
      const rows = [],
        notes = []; // "- label" rows: no icon, shown at the bottom of the box as full-width notes
      for (const l of ls) {
        if (!l.trim()) continue;
        const h = l.match(/^#{1,6}\s+(.*)$/);
        if (h) title = inline(h[1]);
        else if (/^\s*-\s+/.test(l)) notes.push(`<div class="wlgn">${inline(l.replace(/^\s*-\s+/, ""))}</div>`);
        else {
          const m = l.trim().match(/^(\{[^}]+\}|`[^`]+`|\S+)\s*(.*)$/);
          rows.push(`<span class="wlgi">${icon(m[1])}</span><span class="wlgl">${inline(m[2])}</span>`);
        }
      }
      return `<div class="wlgb">${title ? `<div class="wlgt">${title}</div>` : ""}${rows.length ? `<div class="wlgr">${rows.join("")}</div>` : ""}${notes.join("")}</div>`;
    };
    return `<div class="wlg"${K("notes")}>${splitTop(body, /^\+\+\+\s*$/).map(col).join("")}</div>`;
  }

  /*
   * blocks(lines, ctx) → HTML.  ctx: ui (texts) · kinds (tag blocks with data-k so the writeup filter can hide them)
   * · fold (## / ### make folding sections) · depth (how deep inside cards/questions we are)
   */
  function blocks(lines, ctx) {
    const out = [],
      open = [], // heading levels of the folding sections still open
      K = (k) => (ctx.kinds ? ` data-k="${k}"` : "");
    for (let i = 0; i < lines.length; ) {
      const l = lines[i];
      let m;
      if (!l.trim()) {
        i++;
      } else if (/^```/.test(l)) {
        const code = [];
        for (i++; i < lines.length && !/^```/.test(lines[i]); i++) code.push(lines[i]);
        i++;
        out.push(`<div class="cw"${K("notes")}><pre>${esc(code.join("\n"))}</pre>${COPY}</div>`);
      } else if ((m = l.match(OPEN))) {
        const end = blockEnd(lines, i),
          body = lines.slice(i + 1, end),
          name = m[2].toLowerCase(),
          args = m[3].trim(),
          inner = { ...ctx, fold: false, depth: (ctx.depth || 0) + 1 };
        i = end + 1;
        if (name == "question") out.push(question(args, body, ctx));
        else if (name == "cards")
          out.push(
            stack(
              splitTop(body, /^\+\+\+\s*$/).map((c) => ({ html: blocks(c, inner) })),
              inner,
            ),
          );
        else if (name == "legend") out.push(legend(body, ctx, K));
        else if (BNOTE[name]) out.push(bnote(BNOTE[name], args, body, inner, K));
        else out.push(`<div class="blk">${blocks(body, inner)}</div>`); // unknown container: just its content
      } else if ((m = l.match(/^@video\s*(.*)$/i))) {
        out.push(`<div class="vwrap"${K("notes")}>${video(m[1], ctx.ui.vid, ctx.ui.dim, ctx.ui.restart)}</div>`);
        i++;
      } else if ((m = l.match(/^(#{1,3})\s+(.*)$/))) {
        const lv = m[1].length;
        if (ctx.fold) {
          while (open.length && open[open.length - 1] >= lv) open.pop(), out.push("</div></details>");
          open.push(lv);
          const h = lv == 1 ? `<h3 class="h1">${inline(m[2])}</h3>` : lv == 2 ? `<h3>${inline(m[2])}</h3>` : `<h4>${inline(m[2])}</h4>`;
          out.push(`<details class="sec l${lv}" open><summary>${h}</summary><div class="sc">`);
        } else out.push(`<h4 class="ct">${inline(m[2])}</h4>`); // inside cards and hints a heading is just a title
        i++;
      } else if (/^---+\s*$/.test(l)) {
        out.push(`<hr${K("notes")}>`);
        i++;
      } else if (/^\s*\|/.test(l) && i + 1 < lines.length && TSEP.test(lines[i + 1])) {
        const head = cells(l),
          rows = [];
        for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) rows.push(cells(lines[i]));
        const tr = (r, t) => `<tr>${head.map((_, k) => `<${t}>${inline(r[k] || "")}</${t}>`).join("")}</tr>`;
        out.push(`<div class="tw"${K("notes")}><table class="mt"><thead>${tr(head, "th")}</thead><tbody>${rows.map((r) => tr(r, "td")).join("")}</tbody></table></div>`);
      } else if (/^>\s?/.test(l)) {
        const q = [];
        for (; i < lines.length && /^>\s?/.test(lines[i]); i++) q.push(lines[i].replace(/^>\s?/, ""));
        out.push(`<div class="tldr"${K("tldr")}>${inline(q.join(" "))}</div>`);
      } else if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        const ord = /^\s*\d+\./.test(l),
          items = [];
        for (; i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i]); i++) items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        /* every item "`command` what it does": a cheat-sheet layout, commands in one column and what they do in the next */
        const KV = /^(`[^`]+`)\s*(?:[-–—:]\s*)?(\S.*)$/,
          kv = !ord && items.every((t) => KV.test(t));
        const lis = items.map((t) => {
          const m = kv && t.match(KV);
          return m ? `<li><span class="kk">${inline(m[1])}</span><span class="kd">${inline(m[2])}</span></li>` : `<li>${inline(t)}</li>`;
        });
        out.push(`<${ord ? "ol" : "ul"} class="ml${kv ? " kv" : ""}"${K("notes")}>${lis.join("")}</${ord ? "ol" : "ul"}>`);
      } else if (IMGS.test(l)) {
        const row = (l.match(/!\[/g) || []).length > 1; // several images on one line: side by side
        out.push(`<figure class="mf${row ? " mrow" : ""}"${K("notes")}>${inline(l.trim())}</figure>`);
        i++;
      } else {
        const p = [lines[i++]]; // the first line always counts (a "|" line that is not a table stays text)
        for (; i < lines.length && lines[i].trim() && !/^(```|:{3,}|#{1,3}\s|>|@video|---+\s*$|\s*\||\s*([-*]|\d+\.)\s+)/i.test(lines[i]); i++) p.push(lines[i]);
        out.push(`<p${K("notes")}>${inline(p.join(" "))}</p>`);
      }
    }
    while (open.pop()) out.push("</div></details>");
    return out.join("\n");
  }

  /* ---------- the main sections: "# Overview", "# Writeup", "# Wrap-up" (any other # heading = an extra section) ---------- */
  const KEYS = [
    [/^(overview|סקירה)$/i, "overview"],
    [/^(writeup|write-up|walkthrough|מדריך.*|פתרון)$/i, "writeup"],
    [/^(wrap[- ]?up|summary|סיכום)$/i, "wrapup"],
  ];
  /* parse(src, ui) → { sections: [{ key, title, html }] } — key: overview | writeup | wrapup | extra */
  const clean = (src) => src.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, ""); // <!-- comments --> are notes for the author only
  function parse(src, ui) {
    const lines = clean(src).split("\n"),
      secs = [{ key: "overview", title: "", lines: [] }];
    let depth = 0,
      code = false;
    for (const l of lines) {
      if (/^```/.test(l)) code = !code;
      let m;
      if (!code) {
        if (OPEN.test(l)) depth++;
        else if (CLOSE.test(l)) depth--;
        else if (depth == 0 && (m = l.match(/^#\s+(.*?)\s*$/))) {
          const t = m[1],
            k = (KEYS.find(([re]) => re.test(t)) || [0, "extra"])[1];
          if (k == "overview" && secs.length == 1 && !secs[0].lines.some((x) => x.trim())) secs[0].title = t;
          else secs.push({ key: k, title: t, lines: [] });
          continue;
        }
      }
      secs[secs.length - 1].lines.push(l);
    }
    return {
      sections: secs
        .filter((s, i) => i > 0 || s.title || s.lines.some((x) => x.trim()))
        .map((s) => ({ key: s.key, title: s.title, html: blocks(s.lines, { ui, kinds: s.key == "writeup", fold: true, depth: 0 }) })),
    };
  }
  /* the whole file as one piece (no section split) */
  const render = (src, ui) => blocks(clean(src).split("\n"), { ui, kinds: false, fold: true, depth: 0 });
  /* chip(kind, value, bare) → html for {diff:…} {team:…} {icon:…} {tag:…} {ui:…}; js/app/writeup-build.js sets it */
  const api = { parse, render, video, inline, esc, chip: null, MOON, RESTART };
  return api;
})();
