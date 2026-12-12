# 🎄 Advent of Cyber 2026 — Writeups Cabin

An interactive, painted winter-cabin website for publishing my **TryHackMe Advent of Cyber 2026** writeups.
Every ornament on the Christmas tree is an easy room (0–24), every candle on the Hanukkah menorah is a side-quest
("hard") room (1–9) and the dreidel is hard room 10. Click one to read the writeup. The whole page — and every writeup that has a translation — can be switched between **English and Hebrew** with the flag buttons.

It is a plain static site — HTML, CSS, JavaScript, JSON and markdown. **No build step, no server code, no database.**

> Not affiliated with TryHackMe. This is a personal, unofficial writeup blog.

## What's in the cabin

| Thing | What it does |
|---|---|
| **Christmas tree** | 25 ornaments = easy rooms 0–24. Dark = locked · frosted glass = room is out, writeup in progress (click shows the room's details from `rooms.json` — difficulty, team, tags, video — with the Writeup and Wrap-up marked *in progress*) · glowing halo = writeup published (click opens it). |
| **Menorah (Side Quests)** | 9 candles with golden room numbers (they grow on hover). Unlit = locked / not written yet, lit = writeup published. |
| **Dreidel** | Hard room 10. Greyed out until the room is out. |
| **Language** | 🇬🇧 / 🇮🇱 toggle next to the settings button (it moves into ⚙ Settings only when the top bar would be wider than the text box and the **?** is hidden; also in every writeup's top bar). Switches all page texts, panels, messages and the writeups; the choice is remembered (the first visit follows the browser language). |
| **Window** | Click it to call a snowstorm. Click the *Side Quests* writing in the fog to watch it being written again. |
| **Lantern** | Switches between night and light mode. In light mode the buttons, menus and the text box turn a little warmer and lighter. |
| **Fireplace** | Click to put out / light the fire (works through the text box too). |
| **Cat** | Hover to hear it purr, click to say hello. |
| **Music player** | Previous / play / next. The sliders button next to the title opens **Music & sound**: a mute-everything button next to ✕, sound-effects volume + mute, music volume + mute, a **Mute music while in writeups** switch (music pauses only while a writeup is open) and the playlist (untick songs you don't want, ▶ plays one). Every writeup also has a mute button (greyed out while *mute in writeups* is on). |
| **Rooms** | Next to ⚙. Lists every room (guide, AoC 0–24, Side Quests 1–10) with its state — ready, in progress or locked; a click opens the room just like its ornament / candle does. On phones it shows as an ornament icon. |
| **⚙ Settings** | **Performance** (animations on/off, writeup opening effects, 3D dreidel) and **The cabin** (lamp, fireplace, lights, snow) + Reset to defaults (keeps the room and the language). Music volume starts at 5% and sound effects at 30%. Settings are remembered in the browser. |
| **?** | Pinned to the cabin's right edge. Shows what can be clicked, right next to each thing (desktop only). |
| **Hover notes** | On desktop, hovering an ornament, candle, the dreidel, lantern, fireplace, window or cat names it in a quiet line above the scroll bar (after the first *drag* hint has gone). Side rooms show just their name. In Hebrew the line reads right-to-left with the English room names kept in one piece. |
| **Writeups** | Open in a sheet over the cabin, in Noto Sans (Noto Sans Hebrew for Hebrew). Fixed structure: centered title and divider → **Overview** (difficulty, team, content-type icons and tags from `rooms.json`, the text and TL;DR, then the walkthrough video if the room has one — it loads only when you press play) → **Writeup**, with an **Answers only** checkbox on its title line (only the room questions and their answers; unchecked shows everything) → **Wrap-up**. The ☰ button in the writeup bar jumps to any section or part. Inside: questions (with an optional title) with folded answers and hints revealed one at a time, swipeable card stacks (nestable), framed notes (cheat sheet, easter eggs, follow-up), smart tables (shrunk to fit, click to expand), images (click for full size), and videos that quiet the cabin while playing and, with **Dim while playing** on (a switch under every video, off at first, remembered), glide to the middle, dim the page around them (with a ✕ to stop) and hold the scrolling until they pause. A click outside a playing video, or Escape, pauses it; pressing play again — even after closing the writeup — carries on from where it stopped. **From the start** under a video replays it from 0:00. In Hebrew, YouTube videos load with the Hebrew player and Hebrew captions (the video's own Hebrew track, when it has one). Answers and code are always left-to-right, even in Hebrew. |
| **Very wide screens** | When the screen is wider than the cabin picture, the cabin stays fixed in the middle between snowy log walls and a carved window frame (decoration only – no buttons there, and the writeup effects stay inside the cabin). On narrower screens the cabin scrolls and nothing outside it is shown. While the window is resized the waiting screen covers the page and fades out a second after you stop. |

On touch screens the first tap *previews* (the same as hovering) and a second tap opens.
Links out to a room ask first: a writeup's **Open room ↗** button shows a small **Click again to open on TryHackMe ↗** tooltip, and a second click within 4 seconds opens the room in a new tab. Clicking elsewhere, scrolling, Esc or waiting dismisses it. The socials, the Advent of Cyber button and links inside writeups open straight away.

## Adding content — no code needed

Everything about rooms lives in [`content/`](content/README.md):

* `content/rooms.json` – the list of rooms (`aoc[i]` = easy room *i*, `hard[i]` = hard room *i+1*), each with a title and the TryHackMe `link`.
* `content/writeups/aoc-00.md … aoc-24.md`, `hard-01.md … hard-10.md` – one markdown file per writeup (plus `tutorial.md`, the readers' guide). Add `.he.md` for a Hebrew version (the writeup follows the page language; if a writeup only exists in one language, that one is shown).

The state of every ornament/candle is worked out from those files:

| `link` | writeup file | result |
|---|---|---|
| empty | – | locked |
| set | none | **out** — opens the room's details, writeup marked *in progress* |
| set | exists, and its language is listed in the room's `writeup` | **published** — opens the writeup |

So publishing a writeup = set the room's link in `rooms.json` + drop the `.md` file in `content/writeups/` + add its language to the room's `"writeup"` list (`["en"]`, `["en", "he"]`). Only listed files are fetched, so rooms without a writeup cause no 404s. The counters in the text box update by themselves.
Room details (difficulty, team, content type, tags, video) are optional fields in `rooms.json`. The writeup itself is markdown with an `# Overview` / `# Writeup` / `# Wrap-up` structure plus questions, hints, card stacks, notes, images (in `content/img/`), tables and videos. [`content/writeups/tutorial.md`](content/writeups/tutorial.md) is the readers' guide (opened from the legend's **Ready** ornament, or from its **Ready** candle in the hard writeups' design) and doubles as the template that shows every element; its room details are the `guide` entry in `rooms.json`. Framed-note borders live in `content/img/borders/`, and [`content/README.md`](content/README.md) is the full guide.

**Flags are hidden until 2027.** Answers containing `THM{…}` are shown on the site with every character but `_`, `-` and `.` starred (`THM{this_is_a_flag}` → `THM{****_**_*_****}`) while the visitor's clock says 2026 (hovering one explains why); from 01.01.2027 they show in full by themselves. The markdown files always keep the full flags.

## Project layout

```
index.html            page markup + loading screen
css/                  styles, linked in this order (later files may override earlier ones):
  base.css              colors, fonts, focus rings, the waiting screen, "animations off"
  scene.css             the painted cabin: tree lights, ornaments, candles, fire, window, cat, dreidel, lantern
  intro.css             the text box: title, intro, socials, Discord card, the legend
  controls.css          music player, Settings and Music & sound panels, flags, scroll cues, tooltips
  layout.css            around the cabin: snowy walls on wide screens, small screens, phones
  writeup.css           the writeup sheet: box, top bar, jump menu, hard rooms' gold design, code
  writeup-content.css   inside a writeup: headings, questions, card stacks, tables, images, videos, :::legend
  notes.css             framed notes (:::tip, :::eggs, :::followup)
js/content.js         loads content/rooms.json and the writeups, then the scripts below, in order
js/i18n.js            every interface text in English and Hebrew (edit texts or add a language here)
js/markdown.js        small, safe (HTML-escaping) markdown renderer
js/app/               the cabin, split by topic (core, sound, state, snow, tooltips, writeup-*, open-fx,
                      dreidel, panels, cabin, scroll, fit, start); js/app/core.js lists what each file holds.
                      Plain scripts sharing their top-level names: a file may use at load time only what
                      earlier files define; loops and timers start in start.js
js/loader.js          the waiting screen
js/vendor/three.min.js three.js r128 (MIT), bundled so no third-party script is loaded
content/              rooms.json + writeups/*.md + img/ (writeup images, dividers)  (+ README)
img/                  painted plates (night/light), cat, fireplace, dreidel, tree
snd/                  music and sound effects
```

How the scene works: two painted plates (night + light) are stacked; everything interactive is positioned as a percentage of the plate's
1376 × 768 canvas, so it scales with the picture. The light/dark switch cross-fades the plates. Snow, twinkling lights and the cat's breathing are
canvases, the dreidel is a tiny three.js scene, and the frost / warm-glow effects when a writeup opens are drawn on canvases too.

### Performance & compatibility options (⚙ Settings)

* **Animations** – master switch (snow, twinkling lights, cat, spinning dreidel, CSS animation). Off by default if the device asks for reduced motion. Turning it off also switches off the two options below (they keep their own setting for when you turn it back on).
* **Writeup opening effects** – frost, warm glow and zoom.
* **3D dreidel** – uses WebGL; off (or if three.js can't load) shows a flat picture instead.

## Run it locally

The site loads `content/*.json|md` with `fetch`, so open it through a web server, not by double-clicking the file:

```bash
python -m http.server 8000      # (python3 on macOS/Linux) then open http://localhost:8000
```

That is exactly what GitHub Pages will serve, since there is no build step — preview changes this way before committing.

## Publish on GitHub Pages

1. Create a repository and upload **the contents of this folder** (so `index.html` is at the top level). A `.nojekyll` file is included so GitHub serves everything as-is.
2. **Settings → Pages → Build and deployment → Deploy from a branch →** `master` / `(root)` → Save.
3. After about a minute the site is live at `https://<user>.github.io/<repo>/`, or at the custom domain in `CNAME` (`aoc26.anniebelkin.dev`) once its DNS points to GitHub Pages.

All paths are relative, so it works from a sub-folder URL like that and on a custom domain.
The social icons in the text box (GitHub, TryHackMe, LinkedIn) are links in `index.html`; Discord is not a link — hovering or tapping it shows the username with a copy button.
To add a writeup later, commit the new `.md` file and the `rooms.json` change.
After changing **code** (CSS or JS), raise the version in `index.html` (`?v=2` → `?v=3` on every `css/` link, `loader.js` and `content.js`; the other scripts take it from `content.js`) so browsers fetch the new files instead of cached ones. Writeups and `rooms.json` don't need this.

The page needs internet only for the web fonts (Google Fonts); without them it falls back to system fonts. three.js is bundled in `js/vendor/`, so there is no third-party script.

## Security notes (static site on GitHub Pages)

* No server code, no database, no accounts, nothing is collected. The only data stored is the visitor's own settings in `localStorage` (volume, language, switches).
* `index.html` carries a strict **Content-Security-Policy** (meta tag): scripts only from this site (no inline scripts, no third-party scripts), connections only to this site, frames only for YouTube and Vimeo (a YouTube player loads only after the visitor presses play), no plugins, no `<base>`, no forms. GitHub Pages cannot send HTTP headers, so the meta tag is the way; `frame-ancestors` (clickjacking) cannot be set this way.
* Writeup markdown is HTML-escaped before it is rendered; only `http(s)`, `mailto` and relative links/images are allowed, links open with `rel="noopener noreferrer"`, and room links from `rooms.json` are only opened if they are `http(s)`.
* Only people who can commit to the repository can change content, so keep the repository's 2FA on and review pull requests.
* Google Fonts are loaded from Google's servers (visitor IP is shared with Google). To avoid that, download the fonts into the repo and change the `<link>` and the CSP.

## Credits

* **Music and sound effects** — from [Pixabay](https://pixabay.com) (Pixabay Content License): the Christmas and Hanukkah music tracks, the fireplace, blizzard/wind, cat purr and meow, ice, whoosh and window-rub sounds. Please check each track on Pixabay if you reuse them.
* **Artwork** — the painted cabin, tree, menorah, fireplace and cat artwork was created with **Google Gemini** and then edited for this project.
* **Code** — built together with **Claude** (Anthropic), who helped design and write the page, the effects, the content system and this README.
* **Libraries and fonts** — [three.js](https://threejs.org) (MIT), and Google Fonts: Fraunces, Caveat, Mountains of Christmas, JetBrains Mono, Heebo, Noto Sans and Noto Sans Hebrew (SIL Open Font License).
* **Advent of Cyber** is a TryHackMe event; all room content belongs to TryHackMe. The writeups here are my own notes.
