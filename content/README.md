# Content guide

Everything the site shows about rooms comes from this folder — no code changes needed.
**Quick start for a new writeup:** copy [`writeups/tutorial.md`](writeups/tutorial.md) (the readers' guide, opened from the legend's **Ready** ornament or, in the hard design, its **Ready** candle — it uses every element below, and the comments in it show how), rename it, replace the text, and fill the room's fields in `rooms.json`.

## 1. `rooms.json` — the list of rooms
```json
{
  "event": "https://tryhackme.com/adventofcyber26",
  "aoc":  [ { "title": "Key Under the Mat", "he": "…", "writeup": ["en", "he"], "link": "https://tryhackme.com/room/…",
              "difficulty": "easy", "team": "blue", "content": ["website", "vm"],
              "tags": ["passwords", "mfa"], "video": "https://youtu.be/…" }, … 25 items … ],
  "hard": [ { "title": "Frostbitten Perimeter", "link": "", "difficulty": "hard", … }, … 10 items … ]
}
```
* `aoc[i]` is easy room **i** (0 – 24, the star is 24). `hard[i]` is hard room **i + 1** (hard room 10 is the dreidel).
* `link` is the TryHackMe room. **Empty link = the room is still locked.**
* All other fields are optional; an empty value simply isn't shown:

| Field | Values | Shown as |
|---|---|---|
| `he` | Hebrew title | the title in Hebrew |
| `writeup` | the languages the writeup is written in: `["en"]` · `["he"]` · `["en", "he"]` | **add a language here when its `.md` file is ready**: only the files listed are loaded (so the browser shows no 404 for writeups not written yet). Also on `guide`. |
| `difficulty` | `info` · `easy` · `medium` · `hard` · `insane` | signal-bar chip in the Overview (blue / green / amber / red / purple) |
| `team` | `blue` · `red` · `purple` | shield chip in the Overview **and** the ornament's glow color or the hard candle's stripe (no team = green) |
| `content` | list of `website` · `vm` · `file` · `network` · `cloud` · `agent` | small icons with a tooltip |
| `tags` | list of words | `#tag` chips |
| `video` | YouTube / Vimeo / `.mp4` link | the walkthrough video at the end of the Overview (with *From the start* and *Dim while playing* under it) |

## 2. `writeups/` — one markdown file per writeup
* easy room: `aoc-00.md` … `aoc-24.md` (two digits) · hard room: `hard-01.md` … `hard-10.md`
* the readers' guide: `tutorial.md` (its details are the `guide` entry in `rooms.json`, its image is in `img/tutorial/`; framed-note borders are in `img/borders/`)
* Hebrew version (optional): same name with `.he.md`, e.g. `aoc-03.he.md`. A writeup follows the page language (flags); in the writeup bar the flag of a missing language is dimmed.

## How the state is decided
| link | writeup file | on the site |
|------|--------------|-------------|
| empty | – | locked (dark ornament / unlit candle) |
| set | no | **out** — clicking shows the room's details from `rooms.json` (and its video), with the Writeup and Wrap-up marked *in progress* |
| set | yes, and listed in `writeup` | **published** — glowing ornament / lit candle, clicking opens the writeup |

## 3. Writeup structure
```markdown
# Overview
What the room is about…
> **TL;DR:** the room's conclusion

# Writeup
## 1. First part of the room
…
## 2. Second part
…

# Wrap-up
Summary, loose notes, follow-up rooms…
```
* Write the three `#` headings **in English in both languages** — the site shows them translated (Hebrew: סקירה / מדריך / סיכום). `Walkthrough` also works for Writeup, `Summary` for Wrap-up. Any other `#` heading becomes an extra section.
* The title, the dividers, the meta chips and the walkthrough video (from `rooms.json`) are added **automatically** — don't write them.
* The Overview is shown right under the title, without a heading (you still write `# Overview` in the markdown). The other sections start open and fold with their heading; the ☰ button in the writeup bar jumps to any section or `##` part. `##` / `###` headings fold their own part.
* The Writeup section gets an **Answers only** checkbox next to its title (every visit starts unchecked = everything): checked, only room questions and their answers stay. So mark room questions correctly — the checkbox hides by kind (readers don't see the kind).
* `<!-- comments -->` are never shown; use them for notes to yourself.

## 4. Elements
| Element | Syntax |
|---|---|
| Headings, text | `## Heading` (own line, not inside `**…**`) · `**bold**` `*italic*` `` `code` `` `[text](url)` · `- list` / `1. list` · `---` line |
| TL;DR box | `> **TL;DR:** …` (Hebrew: `> **אמ;לק:** …`). Other `>` lines are plain call-outs. |
| Code block | ```` ``` ```` … ```` ``` ```` (gets a copy button) |
| Table | `\| a \| b \|`, then `\|---\|---\|`, then rows. Too wide → shown shrunk, click to expand. |
| Image | `![alt](aoc-02/terminal.webp)` — a path without `http` / `/` is read from `content/img/`. Fitted to the width; if it's bigger, clicking opens it full size. |
| Cheat-sheet list | a list where **every** item is ``- `command` what it does`` → two columns (commands, then what they do), no table head |
| Images side by side | several images on one line: `![a](x.webp) ![b](y.webp)` — shrunk to fit the width |
| Image that never opens | `![alt](aoc-02/terminal.webp){fit}` |
| Smaller image | `![alt](aoc-02/terminal.webp){300}` (pixels) or `{50%}` (of the writeup's width); centered, and still opens full size on click. With `fit`: `{fit 300}` |
| Video | `@video https://youtu.be/…` (YouTube, Vimeo or .mp4). While it plays the cabin goes quiet; with *Dim while playing* on (a switch under the video) it moves to the middle, the page around it dims and scrolling waits until it pauses. |
| Room question | `:::question` … `:::` — a question needed to finish the room (the ones **Answers only** keeps) |
| Other question | `:::question extra` … `:::` (or `exercise` / `other` / `bonus`) — any other question; looks the same |
| Question title | words after it: `:::question Question 1`, `:::question extra Warm-up` — shown above the question; no title = nothing shown |
| Inline icons | `{diff:easy}` · `{team:red}` · `{icon:vm}` · `{tag:web}`: the same icons as the top of the Overview; `{ui:menu}` `{ui:theme}` `{ui:sound}` `{ui:lang}` `{ui:open}` `{ui:close}` `{ui:dim}` `{ui:restart}`: the writeup's own buttons, anywhere in the text or in a table (values as in `rooms.json`) |
| Legend | `:::legend`, then per group a `### Title` and rows of `<icon> label` or `- label` for a note without an icon, shown at the bottom of its box (the icon is a `{…}` token shown without its text, `` `code` ``, or one word / emoji); groups split by `+++`, closed by `:::`. Shown as small boxes side by side. |
| Framed note | `:::tip` (Sweet Cheat Sheet) · `:::eggs` (Christmas Eggs?) · `:::followup` (Follow Up!) … `:::` — centered text in a decorated frame (`img/borders/<kind>_top.png` / `_bottom.png` + a css frame line); it grows with the text. One image inside = a picture frame (the image fills it; any other text goes over the picture). Optional width: `:::tip 420` or `:::tip 80%`. |
| Card stack | `::::cards`, cards separated by a line `+++`, closed by `::::` |
| Nested card stack | more colons: `:::::cards` … `:::::` (a block closes on the **same** number of colons, so `:::question` works inside `::::cards`) |

Inside a question:
```
:::question extra Exercise
What is the flag?            ← the question (any number of lines)
answer: THM{flag}            ← optional; folded until clicked
hint: Look at the headers.   ← 0 or more; each one is a card, shown one by one with the 💡 button
hint: Still stuck? Try curl -I.
      Lines after a hint continue it.
:::
```
Write flags in full (`answer: THM{…}`): until 01.01.2027 the site shows them as stars by itself (`_`, `-` and `.` stay, so the shape shows). Answers are always left-to-right, even in Hebrew.

## 5. Images — `content/img/`
* `content/img/dividers/` – the title and section dividers (`aoc-title.webp`, `aoc-section.webp`).
* One folder per room for screenshots: `content/img/aoc-02/…`, `content/img/hard-03/…`.
* Prefer **WebP**, about 1600 px wide at most, to keep the site fast.
