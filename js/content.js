/*
 * Loads the site content, then starts the app.
 *   content/rooms.json            { event, aoc:[{title, link, difficulty, he?}] (index = room number 0-24),
 *                                   hard:[{…}] (index 0 = hard room 1) }
 *   content/writeups/aoc-NN.md    writeup of easy room NN (two digits: 00 … 24); aoc-NN.he.md = Hebrew version (optional)
 *   content/writeups/hard-NN.md   writeup of hard room NN (01 … 10), same .he.md convention
 * A room's state comes from what exists:  no link and no writeup → locked · link only → "out" (opens the room details, writeup in progress) ·
 * writeup file exists → published (opens the writeup).
 */
/* cache-busting: the scripts below get the same ?v=… as content.js in index.html — raise it there (css, loader.js, content.js) after changing code */
const VER = (document.currentScript && document.currentScript.src.split("?")[1]) || "";
window.CONTENT = { event: "https://tryhackme.com/adventofcyber26", aoc: [], hard: [] };
(async () => {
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
  await Promise.all(
    [
      [C.aoc, "aoc", 0],
      [C.hard, "hard", 1],
    ].flatMap(([list, key, first]) =>
      list.map(async (room, i) => {
        const name = `content/writeups/${key}-${pad(i + first)}`;
        room.md = {};
        if (!room.link) return void (room.state = 0); /* no link yet = locked, nothing to fetch */
        const en = await get(name + ".md"),
          he = en && (await get(name + ".he.md"));
        if (en) room.md.en = en;
        if (he) room.md.he = he;
        room.state = en ? 2 : 1;
      }),
    ),
  );
  for (const src of ["js/i18n.js", "js/markdown.js", "js/app.js"])
    await new Promise((ok) => {
      const s = document.createElement("script");
      s.src = VER ? src + "?" + VER : src;
      s.onload = s.onerror = ok;
      document.body.appendChild(s);
    });
})();
