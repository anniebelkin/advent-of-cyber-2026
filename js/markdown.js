/*
 * Tiny markdown renderer for the writeups (content/writeups/*.md). Supported:
 *   # / ## / ###        headings (each one opens a collapsible section that runs to the next heading of the same or a higher level)
 *   > quote             call-out (TL;DR box)
 *   | a | b |           table (first row = header, then a |---|---| line; cells may hold inline markdown)
 *   - item / 1. item    lists             ```code```        code block with a copy button
 *   **bold** *italic* `code` [text](url) ![alt](image)
 *   @video <url>        YouTube / Vimeo / .mp4 (no url = placeholder box)
 *   :::question  … answer: … hint: …  :::    question with collapsible answer (copy button) and hint
 * Answers holding a flag (THM{…}) show it with stars until the end of 2026; the .md files keep the full flag.
 * Everything is HTML-escaped first; only http(s), mailto and relative links/images are allowed.
 */
const MD = (() => {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const safe = (u) => (/^(https?:|mailto:|\/|\.{1,2}\/|#|[\w-]+\/)/i.test(u.trim()) ? esc(u.trim()) : "#");
  const COPY =
    '<button class="cpy" type="button" aria-label="Copy" title="Copy"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg></button>';

  function inline(text) {
    const keep = [];
    let s = esc(text).replace(/`([^`]+)`/g, (_, c) => `\u0000${keep.push(`<code class="ic">${c}</code>`) - 1}\u0000`);
    s = s
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => `<img src="${safe(u)}" alt="${a}" loading="lazy">`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${safe(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<i>$2</i>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, n) => keep[+n]);
  }

  function video(url, label) {
    url = (url || "").trim();
    let m;
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/)))
      return `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Video walkthrough" loading="lazy" allowfullscreen></iframe></div>`;
    if ((m = url.match(/vimeo\.com\/(\d+)/)))
      return `<div class="vid"><iframe src="https://player.vimeo.com/video/${m[1]}" title="Video walkthrough" loading="lazy" allowfullscreen></iframe></div>`;
    if (/\.(mp4|webm)(\?.*)?$/i.test(url)) return `<div class="vid"><video src="${safe(url)}" controls preload="metadata"></video></div>`;
    return `<div class="vid"><div style="text-align:center"><i>▶</i><br>${label}</div></div>`;
  }

  /* flags stay hidden on the site while the event year lasts (local time); after 01.01.2027 they show in full */
  const REDACT = new Date() < new Date(2027, 0, 1);
  const FLAG = /THM\{[^}]*\}/g;
  function answer(ans) {
    if (REDACT && FLAG.test(ans)) {
      FLAG.lastIndex = 0;
      const hid = ans.replace(FLAG, (f) => "THM{" + "*".repeat(Math.max(6, f.length - 5)) + "}");
      return `<div class="cw rd"><code tabindex="0" data-rd="1">${esc(hid)}</code></div>`; // no copy button: there is nothing to copy
    }
    FLAG.lastIndex = 0;
    return `<div class="cw"><code>${esc(ans)}</code>${COPY}</div>`;
  }

  function question(lines, ui) {
    const q = [];
    let ans = "",
      hint = "",
      cur = q;
    for (const l of lines) {
      let m;
      if ((m = l.match(/^answer:\s*(.*)$/i))) (ans = m[1]), (cur = null);
      else if ((m = l.match(/^hint:\s*(.*)$/i))) (hint = m[1]), (cur = null);
      else if (cur) cur.push(l);
    }
    return (
      `<p><b>${inline(q.join(" "))}</b></p>` +
      (ans ? `<details><summary>${ui.ans}</summary>${answer(ans)}</details>` : "") +
      (hint ? `<details class="h"><summary>💡 ${ui.hint}</summary>${inline(hint)}</details>` : "")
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

  function render(src, ui) {
    const lines = src.replace(/\r\n?/g, "\n").split("\n");
    const out = [],
      open = []; // heading levels of the sections still open
    for (let i = 0; i < lines.length; ) {
      const l = lines[i];
      let m;
      if (!l.trim()) {
        i++;
      } else if (/^```/.test(l)) {
        const code = [];
        for (i++; i < lines.length && !/^```/.test(lines[i]); i++) code.push(lines[i]);
        i++;
        out.push(`<div class="cw"><pre>${esc(code.join("\n"))}</pre>${COPY}</div>`);
      } else if (/^:::question/i.test(l)) {
        const q = [];
        for (i++; i < lines.length && !/^:::\s*$/.test(lines[i]); i++) q.push(lines[i]);
        i++;
        out.push(question(q, ui));
      } else if ((m = l.match(/^@video\s*(.*)$/i))) {
        out.push(video(m[1], ui.vid));
        i++;
      } else if ((m = l.match(/^(#{1,3})\s+(.*)$/))) {
        const lv = m[1].length;
        while (open.length && open[open.length - 1] >= lv) open.pop(), out.push("</div></details>");
        open.push(lv);
        const h = lv == 1 ? `<h3 class="h1">${inline(m[2])}</h3>` : lv == 2 ? `<h3>${inline(m[2])}</h3>` : `<h4>${inline(m[2])}</h4>`;
        out.push(`<details class="sec l${lv}" open><summary>${h}</summary><div class="sc">`);
        i++;
      } else if (/^---+\s*$/.test(l)) {
        out.push("<hr>");
        i++;
      } else if (/^\s*\|/.test(l) && i + 1 < lines.length && TSEP.test(lines[i + 1])) {
        const head = cells(l),
          rows = [];
        for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) rows.push(cells(lines[i]));
        const tr = (r, t) => `<tr>${head.map((_, k) => `<${t}>${inline(r[k] || "")}</${t}>`).join("")}</tr>`;
        out.push(`<div class="tw"><table class="mt"><thead>${tr(head, "th")}</thead><tbody>${rows.map((r) => tr(r, "td")).join("")}</tbody></table></div>`);
      } else if (/^>\s?/.test(l)) {
        const q = [];
        for (; i < lines.length && /^>\s?/.test(lines[i]); i++) q.push(lines[i].replace(/^>\s?/, ""));
        out.push(`<div class="tldr">${inline(q.join(" "))}</div>`);
      } else if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        const ord = /^\s*\d+\./.test(l),
          items = [];
        for (; i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i]); i++) items.push(`<li>${inline(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""))}</li>`);
        out.push(`<${ord ? "ol" : "ul"} class="ml">${items.join("")}</${ord ? "ol" : "ul"}>`);
      } else if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(l)) {
        out.push(`<figure class="mf">${inline(l)}</figure>`);
        i++;
      } else {
        const p = [lines[i++]]; // the first line always counts (a "|" line that is not a table stays text)
        for (; i < lines.length && lines[i].trim() && !/^(```|:::|#{1,3}\s|>|@video|---+\s*$|\s*\||\s*([-*]|\d+\.)\s+)/i.test(lines[i]); i++) p.push(lines[i]);
        out.push(`<p>${inline(p.join(" "))}</p>`);
      }
    }
    while (open.pop()) out.push("</div></details>");
    return out.join("\n");
  }
  return { render };
})();
