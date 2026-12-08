# Content guide

Everything the site shows about rooms comes from this folder — no code changes needed.

## 1. `rooms.json` — the list of rooms
```json
{
  "event": "https://tryhackme.com/adventofcyber26",
  "aoc":  [ { "title": "Prologue: Boot Sequence", "link": "https://tryhackme.com/room/…", "difficulty": "Easy" }, … 25 items … ],
  "hard": [ { "title": "Frostbitten Perimeter",   "link": "", "difficulty": "Hard" }, … 10 items … ]
}
```
* `aoc[i]` is easy room **i** (0 – 24, the star is 24). `hard[i]` is hard room **i + 1** (hard room 10 is the dreidel).
* `link` is the TryHackMe room. **Empty link = the room is still locked.**
* Optional per room: `"he"` (Hebrew title), `"difficulty"` (`Easy`, `Medium`, `Hard`).

## 2. `writeups/` — one markdown file per writeup
* easy room: `aoc-00.md` … `aoc-24.md` (two digits) · hard room: `hard-01.md` … `hard-10.md`
* Hebrew version (optional): same name with `.he.md`, e.g. `aoc-03.he.md`. A writeup follows the page language (flags); in the writeup bar the flag of a missing language is dimmed.

## How the state is decided
| link | writeup file | on the site |
|------|--------------|-------------|
| empty | – | locked (dark ornament / unlit candle) |
| set | no | **out**, no writeup yet — clicking opens the room on TryHackMe |
| set | yes | **published** — glowing ornament / lit candle, clicking opens the writeup |

## Markdown you can use
`# Big heading` · `## Heading` · `### Small heading` (each heading folds its section open and closed; write it on its own line, not inside `**…**`) · `**bold**` `*italic*` `` `code` `` `[text](url)` `![alt](image-url)` · `- list` / `1. list` ·
`> call-out` (the yellow TL;DR box: start it with `**TL;DR:**`, or `**אמ;לק:**` in Hebrew) · tables (`| a | b |` header row, then `|---|---|`, then rows) · ```` ``` ```` code block (gets a copy button) · `---` line ·
`@video https://youtu.be/…` (YouTube, Vimeo or .mp4; not used in the sample writeups, but it works) ·
```
:::question
What is the flag?
answer: THM{flag}
hint: Look at the headers.
:::
```
Put images in `content/img/` and reference them as `content/img/name.png`.

Write flags in full (`answer: THM{…}`): until 01.01.2027 the site shows them as stars by itself.
