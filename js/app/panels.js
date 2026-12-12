/* page language and the ⚙ Settings / Music & sound panels */
/* ---------- page language ---------- */
function applyLang() {
  const he = P.lang == "he",
    d = document.documentElement;
  d.lang = P.lang;
  d.dataset.lang = P.lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.innerHTML = T(e.dataset.i18n)));
  ["lgw", "lgwh"].forEach((id) => {
    $(id).title = T("lgGuide");
    $(id).setAttribute("aria-label", T("lgGuide"));
  });
  ["panel", "mpanel", "rpanel"].forEach((id) => ($(id).dir = he ? "rtl" : "ltr"));
  $("lang").innerHTML = flagBtns(P.lang);
  $("lang").setAttribute("aria-label", T("language"));
  buildPanels();
  if (window.refreshHints) refreshHints();
  sync(); // counters, panel state
  if (window.fitReady) fitAll();
}
function setLang(l) {
  if (P.lang == l) return;
  P.lang = l;
  applyLang();
  if ($("modal").classList.contains("on")) openW(cur); // the open writeup follows
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-l]");
  if (b) setLang(b.dataset.l);
});

/* ---------- panels: ⚙ Settings (top left) and the music button's "Music & sound"; only one is open at a time ---------- */
const SW = (k, label, hint) =>
    `<label class="sw"><span>${label}${hint ? `<small>${hint}</small>` : ""}</span><input type="checkbox" role="switch" data-p="${k}"><i aria-hidden="true"></i></label>`,
  VOLROW = (v, label) =>
    `<div class="vol"><button class="pi" data-a="${v}mute" aria-label="${label}"></button><input dir="ltr" type="range" min="0" max="1" step=".05" data-v="${v}" aria-label="${label} volume"><output></output></div>`,
  PHEAD = (t, extra = "") => `<div class="ph"><b>${t}</b><span class="pha">${extra}<button class="pi" data-a="close" aria-label="${T("close")}">✕</button></span></div>`,
  PANELS = { panel: "pbtn", mpanel: "mset", rpanel: "rbtn" };
let openP = null;
function buildPanels() {
  $("panel").innerHTML = `${PHEAD(T("settings"), `<span class="langhd">${flagBtns(P.lang)}</span><button class="pi" data-a="reset" aria-label="${T("reset")}" title="${T("reset")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg></button>`)}<div class="pb">
<section><h3>${T("perf")}</h3>${SW("anim", T("anim"), T("animH"))}<div class="sub">${SW("fx", T("fx"), T("fxH"))}${SW("d3", T("d3"), T("d3H"))}</div><p class="note" id="pnote"></p></section>
<section><h3>${T("cabin")}</h3>${SW("theme", T("lampOn"), T("lampH"))}${SW("fire", T("fire"))}${SW("lights", T("lights"))}${SW("snow", T("snow"))}</section>

</div>`;
  $("mpanel").innerHTML = `${PHEAD(T("musicSound"), `<button class="pi muteall" data-a="muteall" aria-label="${T("wMute")}" title="${T("wMute")}">${SPK}</button>`)}<div class="pb">
<section><h3>${T("sfx")}</h3>${VOLROW("sfx", T("sfx"))}</section>
<section><h3>${T("music")}</h3>${SW("muteW", T("muteW"))}${VOLROW("mus", T("music"))}<ul class="pl" aria-label="${T("playlist")}">${TR.map(
    ([t], i) =>
      `<li><label><input type="checkbox" data-t="${i}"><i aria-hidden="true"></i><span>${t}</span></label><button class="pi" data-pt="${i}" aria-label="Play ${t}">▶</button></li>`,
  ).join("")}</ul></section></div>`;
  buildRooms();
  panelsBuilt = true;
}
/* ---------- 🎄 Rooms: every room in one plain list, so a writeup is always a click away; the cabin stays the way to explore ---------- */
/* a row looks like its ornament: glowing = ready, frosted = out but the writeup is in progress, dim = locked */
const ROOM_ST = ["locked", "wip", "ready"];
const roomRow = (kind, i, room, s, num) =>
  `<li><button type="button" class="rrow r-${ROOM_ST[s]}" data-rk="${kind}" data-ri="${i}"${s ? "" : " disabled"}><span class="rn">${num}</span><span class="rt">${MD.esc(roomTitle(room, P.lang, kind == "sq"))}</span><span class="rs">${T("rs_" + ROOM_ST[s])}</span></button></li>`;
function buildRooms() {
  const n = (a) => a.filter((v) => v == 2).length;
  $("rpanel").setAttribute("aria-label", T("roomsT"));
  $("rpanel").innerHTML = `${PHEAD(T("roomsT"))}<div class="pb">
<section><ul class="rl"><li><button type="button" class="rrow r-guide" data-rk="guide"><span class="rn">?</span><span class="rt">${T("lgGuide")}</span></button></li></ul></section>
<section><h3>${T("aoc")} <span class="rc">${n(S)}/25</span></h3><ul class="rl">${CONTENT.aoc.map((r, i) => roomRow("aoc", i, r, S[i], i)).join("")}</ul></section>
<section><h3>${T("sq")} <span class="rc">${n(H)}/10</span></h3><ul class="rl">${CONTENT.hard.map((r, i) => roomRow("sq", i, r, H[i], i + 1)).join("")}</ul></section></div>`;
}
/* a row opens its room just as its ornament / candle / the dreidel does (the opening effect starts from it); closing the writeup comes back here */
$("rpanel").addEventListener("click", (e) => {
  const b = e.target.closest(".rrow");
  if (!b || b.disabled) return;
  const i = +b.dataset.ri,
    k = b.dataset.rk;
  showPanel("rpanel");
  if (k == "guide") openGuide($("lgw"), false);
  else if (k == "aoc") click(i, document.querySelector(`#orns .orn[data-i="${i}"]`));
  else clickH(i, i == 9 ? ($("dre").offsetParent ? $("dre") : $("dreimg")) : document.querySelector(`#ov [data-hard="${i}"]`));
  opener = $("rbtn");
});
function panelSync() {
  if (!panelsBuilt) return;
  const all = (q) => document.querySelectorAll(q),
    sp = (v, val, mute) => {
      const r = document.querySelector(`[data-v="${v}"]`),
        x = mute ? 0 : val;
      r.value = x;
      r.nextElementSibling.textContent = Math.round(x * 100) + "%";
      document.querySelector(`[data-a="${v}mute"]`).textContent = x == 0 ? "🔇" : "🔊";
    };
  all(".spanel input[data-p]").forEach((i) => {
    const k = i.dataset.p,
      dep = k == "snow" || k == "fx" || k == "d3"; // these only make sense while animations are on
    i.checked = k == "theme" ? P.theme == "light" : dep ? P[k] && P.anim : !!P[k];
    if (dep) {
      i.disabled = !P.anim;
      i.closest(".sw").classList.toggle("dis", !P.anim);
    }
  });
  sp("mus", mVol, mMute);
  sp("sfx", P.sfx, P.sfxMute);
  const left = P.tracks.filter(Boolean).length;
  all(".spanel input[data-t]").forEach((i) => {
    const k = +i.dataset.t;
    i.checked = P.tracks[k];
    i.disabled = P.tracks[k] && left == 1;
    i.closest("li").classList.toggle("cur", k == track && P.music && !A.music.paused);
  });
  $("pnote").textContent = RM ? T("noteRM") : !window.THREE ? T("note3D") : "";
}
function showPanel(id, kb) {
  openP = openP === id ? null : id;
  if (openP == "rpanel") {
    /* under its own button (on small screens every panel spans the width, see css) */
    const r = $("rbtn").getBoundingClientRect();
    $("rpanel").style.left = innerWidth > 560 ? Math.max(8, Math.min(r.left, innerWidth - $("rpanel").offsetWidth - 8)) + "px" : "";
    if (kb) setTimeout(() => $("rpanel").querySelector(".rrow:not(:disabled)").focus(), 30); // opened from the keyboard: straight into the list
  }
  for (const [p, b] of Object.entries(PANELS)) {
    $(p).classList.toggle("on", openP == p);
    $(b).setAttribute("aria-expanded", openP == p);
  }
}
function resetSettings() {
  const { theme, fire, lang } = P; // the room, and the language, stay as they are
  Object.assign(P, DEF_P, { theme, fire, lang, tracks: TR.map(() => true) });
  mVol = 0.05;
  mMute = false;
  try {
    localStorage.removeItem(KEY);
  } catch (e) {}
  if (D3()) initDre();
  playSync();
  sync();
}
$("pbtn").onclick = () => showPanel("panel");
$("mset").onclick = () => showPanel("mpanel");
$("rbtn").onclick = (e) => showPanel("rpanel", e.detail === 0);
addEventListener("keydown", (e) => {
  if (e.key == "Escape" && openP && !$("modal").classList.contains("on")) {
    const b = $(PANELS[openP]);
    showPanel(openP);
    b.focus();
  }
});
document.addEventListener("pointerdown", (e) => {
  if (openP && !e.target.closest(".spanel,#pbtn,#mset,#rbtn,#lang,[data-l]")) showPanel(openP);
});

(function () {
  const H_ = [
      ["#win", "t", "h0", 1, 1],
      ["#cg", "t", "h1", 1.5, 1.4],
      ["#cat", "c", "h2", 0.8, 0.9],
      ["#fp", "bi", "h3", 1, 1],
    ],
    hs = $("hints");
  H_.forEach(([sel, an, tx, gw, gh], i) => {
    const g = document.createElement("div");
    g.className = "hg";
    g.dataset.s = sel;
    const l = document.createElement("div");
    l.className = "hh";
    l.dataset.k = tx;
    hs.append(g, l);
  });
  const tr = document.createElement("div");
  tr.className = "hh";
  tr.dataset.k = "h4";
  tr.style.cssText = "left:76.2%;top:83.2%;transform:translate(-100%,-50%)"; // just left of ornament 0, pointing at it
  hs.append(tr);
  const ARW = { h3: "▲", h4: "▶" }; // the arrow comes after the words, so in Hebrew it is written first
  window.refreshHints = () =>
    hs.querySelectorAll(".hh").forEach((e) => {
      const a = ARW[e.dataset.k];
      e.textContent = !a ? T(e.dataset.k) : P.lang == "he" ? a + " " + T(e.dataset.k) : T(e.dataset.k) + " " + a;
    });
  function place() {
    const st = $("stage"),
      sr = st.getBoundingClientRect();
    if (!sr.width) return;
    const kids = hs.children;
    H_.forEach(([sel, an, tx, gw, gh], i) => {
      const e = document.querySelector(sel);
      if (!e) return;
      const r = e.getBoundingClientRect(),
        g = kids[i * 2],
        l = kids[i * 2 + 1],
        cx = r.left + r.width / 2,
        cy = an == "t" ? r.top - 14 : an == "bi" ? r.bottom + 12 : r.top + r.height / 2,
        P_ = (v, o, d) => (((v - o) / d) * 100).toFixed(2) + "%";
      l.style.left = P_(cx, sr.left, sr.width);
      l.style.top = P_(cy, sr.top, sr.height);
      if (tx == "h3") {
        // the fireplace note would sit on the text box: put it just under the box, with an arrow pointing up
        const ib = $("intro").getBoundingClientRect();
        if (ib.width) {
          l.style.left = P_(ib.left + ib.width / 2, sr.left, sr.width);
          l.style.top = P_(ib.bottom + 16, sr.top, sr.height);
        }
      }
      g.style.left = P_(r.left + r.width / 2, sr.left, sr.width);
      g.style.top = P_(r.top + r.height / 2, sr.top, sr.height);
      g.style.width = ((r.width / sr.width) * 100 * gw).toFixed(2) + "%";
      g.style.height = ((r.height / sr.height) * 100 * gh).toFixed(2) + "%";
    });
  }
  window.placeHints = place;
  addEventListener("resize", place);
  new MutationObserver((m) => {
    if (document.body.classList.contains("hints")) place();
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
})();

(function () {
  const ok = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  async function cp(t) {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch (e) {
      const a = document.createElement("textarea");
      a.className = "cpytmp";
      a.value = t;
      a.style.cssText = "position:fixed;left:-999px;top:0;opacity:0";
      document.body.appendChild(a);
      a.select();
      let r = false;
      try {
        r = document.execCommand("copy");
      } catch (_) {}
      a.remove();
      return r;
    }
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest(".cpy");
    if (!b) return;
    e.preventDefault();
    const el = b.parentElement.querySelector("pre,code");
    if (!el) return;
    if (await cp(el.textContent.trim())) {
      const o = b.innerHTML;
      b.innerHTML = ok;
      b.classList.add("ok");
      toast(T("copied"));
      setTimeout(() => {
        b.innerHTML = o;
        b.classList.remove("ok");
      }, 1400);
    } else toast(T("copyFail"));
  });
})();

(function () {
  let lastPT = "mouse",
    cur = null;
  const SEL = ".orn.s2,.orn.s1,.cdl.pub,.cdl.av,#cat,#win";
  function setH(t, on) {
    t.classList.toggle("th", on);
    cur = on ? t : cur === t ? null : cur;
    t.dispatchEvent(new MouseEvent(on ? "mouseenter" : "mouseleave"));
    hvSet(on ? hvText(t) : ""); // phones: the preview tap names the thing above the scroll bar
  }
  addEventListener(
    "pointerdown",
    (e) => {
      lastPT = e.pointerType || "mouse";
      if (lastPT === "touch" && cur) {
        const t = e.target.closest && e.target.closest(SEL);
        if (t !== cur) setH(cur, false);
      }
    },
    true,
  );
  document.addEventListener(
    "click",
    (e) => {
      if (lastPT !== "touch") return;
      const t = e.target.closest && e.target.closest(SEL);
      if (!t || cur === t) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      setH(t, true);
    },
    true,
  );
})();
(function () {
  const hb = $("hbtn");
  let pin = false,
    hov = false,
    ht;
  const upd = () => {
    const v = pin || hov;
    document.body.classList.toggle("hints", v);
    hb.setAttribute("aria-expanded", v);
  };
  hb.addEventListener("click", () => {
    pin = !pin;
    upd();
  });
  hb.addEventListener("pointerenter", (ev) => {
    if (ev.pointerType === "touch") return;
    clearTimeout(ht);
    hov = true;
    upd();
  });
  hb.addEventListener("pointerleave", () => {
    ht = setTimeout(() => {
      hov = false;
      upd();
    }, 150);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pin) {
      pin = false;
      upd();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (pin && e.target !== hb && !hb.contains(e.target)) {
      pin = false;
      upd();
    }
  });
})();
document.querySelectorAll(".spanel").forEach((pn) => {
  pn.addEventListener("change", (e) => {
    const t = e.target,
      d = t.dataset;
    if (d.p) {
      if (d.p == "theme") setTheme(t.checked ? "light" : "dark");
      else {
        P[d.p] = t.checked;
        if (D3()) initDre();
        playSync();
        sync();
      }
    } else if (d.t != null) {
      P.tracks[+d.t] = t.checked;
      if (!P.tracks.some(Boolean)) P.tracks[+d.t] = true;
      if (!P.tracks[track]) setTrack(1);
      saveSettings();
      panelSync();
    } else if (d.v == "sfx") SFX.glass();
  });
  pn.addEventListener("input", (e) => {
    const t = e.target,
      v = t.dataset.v;
    if (v == "mus") {
      mVol = +t.value;
      mMute = mVol == 0;
      aApply();
    } else if (v == "sfx") {
      P.sfx = +t.value;
      P.sfxMute = P.sfx == 0;
      aApply();
    }
  });
  pn.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.a == "close") showPanel(openP);
    else if (d.a == "muteall") toggleAllMute();
    else if (d.a == "musmute") {
      mMute = !mMute;
      if (!mMute && mVol == 0) mVol = 0.05;
      aApply();
    } else if (d.a == "sfxmute") {
      P.sfxMute = !P.sfxMute;
      if (!P.sfxMute && P.sfx == 0) P.sfx = 0.3;
      aApply();
    } else if (d.a == "reset") resetSettings();
    else if (d.pt != null) {
      P.music = true;
      P.tracks[+d.pt] = true;
      playTrack(+d.pt);
      playSync();
    }
  });
});
