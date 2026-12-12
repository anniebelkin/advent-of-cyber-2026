/*
 * Loads the site content, then starts the app.
 *   content/rooms.json            { event, aoc:[{title, link, difficulty, he?}] (index = room number 0-24),
 *                                   hard:[{…}] (index 0 = hard room 1) }
 *   content/writeups/aoc-NN.md    writeup of easy room NN (two digits: 00 … 24); aoc-NN.he.md = Hebrew version (optional)
 *   content/writeups/hard-NN.md   writeup of hard room NN (01 … 10), same .he.md convention
 * A room's "writeup" in rooms.json lists the languages it has, e.g. ["en"] or ["en", "he"]; only those files are fetched
 * (so the browser never logs a 404 for a writeup that isn't written yet).
 * A room's state:  no link → locked · link, no writeup → "out" (opens the room details, writeup in progress) ·
 * link and a writeup that loads → published (opens the writeup).
 */
/* cache-busting: the scripts below get the same ?v=… as content.js in index.html — raise it there (css, loader.js, content.js) after changing code */
const VER = (document.currentScript && document.currentScript.src.split("?")[1]) || "";
window.CONTENT = { event: "https://tryhackme.com/adventofcyber26", aoc: [], hard: [] };
(async () => {
  /* the languages a rooms.json entry says it has a writeup in: "writeup": ["en", "he"] (or "en he") */
  const langs = (o) => {
    const w = o && o.writeup;
    return new Set((Array.isArray(w) ? w : typeof w == "string" ? w.split(/[\s,]+/) : []).map((x) => String(x).toLowerCase()));
  };
  const get = async (url) => {
    try {
      const r = await fetch(url);
      if (!r.ok) return null;
      const t = await r.text();
      return /^\s*<(!doctype|html)/i.test(t) || !t.trim() ? null : t;
    } catch (e) {
      return null;
    }
  };
  const pad = (n) => String(n).padStart(2, "0");
  let data = null;
  try {
    data = JSON.parse(await get("content/rooms.json"));
  } catch (e) {
    console.error("content/rooms.json could not be loaded — serve the folder over http(s)", e);
  }
  const blank = (n, first, kind) => Array.from({ length: n }, (_, i) => ({ title: `${kind} ${i + first}`, link: "" }));
  const C = window.CONTENT;
  C.event = (data && data.event) || C.event;
  C.aoc = (data && data.aoc) || blank(25, 0, "Room");
  C.hard = (data && data.hard) || blank(10, 1, "Hard room");
  /* the reader's guide: how to read and use the writeups. Opened from the AoC "Ready" ornament in the legend.
     Its markdown is content/writeups/tutorial.md (+ .he.md); its chips and video come from rooms.json "guide". */
  C.guide = Object.assign({ title: "How to read the writeups" }, data && data.guide, { md: {} });
  const guideMd = async () => {
    const has = langs(data && data.guide),
      en = has.has("en") && (await get("content/writeups/tutorial.md")),
      he = has.has("he") && (await get("content/writeups/tutorial.he.md"));
    if (en) C.guide.md.en = en;
    if (he) C.guide.md.he = he;
  };
  await Promise.all([
    guideMd(),
    ...[
      [C.aoc, "aoc", 0],
      [C.hard, "hard", 1],
    ].flatMap(([list, key, first]) =>
      list.map(async (room, i) => {
        const name = `content/writeups/${key}-${pad(i + first)}`;
        room.md = {};
        if (!room.link) return void (room.state = 0); /* no link yet = locked, nothing to fetch */
        const has = langs(room),
          en = has.has("en") && (await get(name + ".md")),
          he = has.has("he") && (await get(name + ".he.md"));
        if (en) room.md.en = en;
        if (he) room.md.he = he;
        room.state = en || he ? 2 : 1;
      }),
    ),
  ]);
  /* the app, in order: the files share their top-level names, and each one may use only what the earlier ones defined
     while it loads (anything, later, from inside its functions) */
  const APP = ["core", "sound", "state", "snow", "tooltips", "writeup-build", "writeup-parts", "writeup-video", "writeup-open", "open-fx", "dreidel", "panels", "cabin", "scroll", "fit", "start"];
  for (const src of ["js/i18n.js", "js/markdown.js", ...APP.map((f) => `js/app/${f}.js`)])
    await new Promise((ok) => {
      const s = document.createElement("script");
      s.src = VER ? src + "?" + VER : src;
      s.onload = s.onerror = ok;
      document.body.appendChild(s);
    });
})();
