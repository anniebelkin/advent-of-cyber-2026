/* drawing the current state: hard-room candles, the dreidel, sync() and the light/dark theme */
function renderCandles() {
  let s = "";
  CAN.forEach((c, k) => {
    const [x, t, b] = c,
      h = CANH[k],
      st = H[h],
      lab = h + 1,
      state = ["locked", "out, writeup in progress", "lit, open writeup"][st];
    s += `<g class="cdl${st == 2 ? " pub" : st == 1 ? " av" : ""}" data-hard="${h}" tabindex="0" role="button" aria-label="Hard room ${lab}, ${String(HN[h]).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}: ${state}"><rect class="hit" x="${x - 10}" y="${t - 22}" width="20" height="${b - t + 38}" fill="transparent"/>`;
    if (st == 0) s += `<rect x="${x - 4.4}" y="${t - 1}" width="8.8" height="${b - t + 2}" rx="3" fill="#05070d" opacity=".62"/>`;
    else s += `<line x1="${x}" y1="${t - 1}" x2="${x}" y2="${t - 4}" stroke="#2a2118" stroke-width="1.1"/>`;
    /* a thin stripe in the team color (no team: green, as on the ornaments) winds around the candle, like a candy cane */
    const tc = st && (TEAMC[lc((CONTENT.hard[h] || {}).team)] || NOTEAM);
    if (tc) {
      /* bands along the front half of a helix (x = sin, so they bend where the candle turns away), shaded towards the sides,
         under a thin glossy highlight */
      const r = 4.3,
        pitch = 13,
        rise = pitch * 0.38,
        w = 2.1,
        pt = (a, y0, k) => `${(x + r * Math.sin(a)).toFixed(2)} ${(y0 - (rise * k) / 12).toFixed(2)}`;
      let ln = "";
      for (let y0 = t - rise; y0 < b + rise + 4; y0 += pitch / 2) {
        let up = "",
          dn = "";
        for (let k = 0; k <= 12; k++) {
          const a = -Math.PI / 2 + (Math.PI * k) / 12;
          up += `${k ? "L" : "M"}${pt(a, y0, k)}`;
          dn = `L${pt(a, y0 + w, k)}` + dn;
        }
        ln += up + dn + "Z";
      }
      s += `<clipPath id="cc${h}"><rect x="${x - 3.5}" y="${t + 0.6}" width="7" height="${b - t - 0.6}" rx="2.2"/></clipPath><g clip-path="url(#cc${h})" class="ccw ccb"><path d="${ln}" fill="${tc}"/><path d="${ln}" fill="url(#ccx)"/><path d="${ln}" fill="url(#ccy)"/></g><g clip-path="url(#cc${h})" class="ccw cch"><rect x="${x - 4.1}" y="${t}" width="8.2" height="${b - t}" fill="url(#cch)"/></g>`;
    }
    if (st == 2)
      s += `<circle class="halo" cx="${x}" cy="${t - 11}" r="30" fill="url(#hg)"/><path class="flame" d="M${x} ${t - 3}C${x + 3.8} ${t - 6} ${x + 3.2} ${t - 13} ${x} ${t - 20}C${x - 3.2} ${t - 13} ${x - 3.8} ${t - 6} ${x} ${t - 3}Z" fill="url(#fw)"/><path class="flame" d="M${x} ${t - 3.5}C${x + 1.6} ${t - 5.5} ${x + 1.4} ${t - 9} ${x} ${t - 12}C${x - 1.4} ${t - 9} ${x - 1.6} ${t - 5.5} ${x} ${t - 3.5}Z" fill="#fff8dc"/>`;
    s += `<text class="cn" x="${x}" y="${b + 10}" text-anchor="middle">${lab}</text></g>`;
  });
  /* shading for the candle stripes: full in the lit middle, fading to the edges */
  const defs = `<defs><linearGradient id="ccg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".3" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient><mask id="ccm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#ccg)"/></mask><linearGradient id="ccx" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-opacity=".78"/><stop offset=".2" stop-opacity=".3"/><stop offset=".4" stop-opacity="0"/><stop offset=".66" stop-opacity=".18"/><stop offset="1" stop-opacity=".8"/></linearGradient><linearGradient id="ccy" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-opacity=".05"/><stop offset=".5" stop-opacity=".15"/><stop offset="1" stop-opacity=".55"/></linearGradient><linearGradient id="cch" x1="0" x2="1" y1="0" y2="0"><stop offset=".18" stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
  $("cg").innerHTML = defs + s;
}
/* the dreidel is always there; until hard room 10 is out it is greyed and its legend row is hidden */
function dreSync() {
  const c = $("dre"),
    im = $("dreimg"),
    s = H[9],
    d3 = window.THREE && dr && D3(),
    src = P.theme == "light" ? "img/dreidel_still_light.webp" : "img/dreidel_still_dark.webp",
    st = ["locked", "out, writeup in progress", "spinning, open writeup"][s];
  c.style.display = d3 ? "block" : "none";
  im.style.display = d3 ? "none" : "block";
  if (im.getAttribute("src") != src) im.src = src;
  [c, im].forEach((e) => {
    e.classList.toggle("lk", s == 0);
    e.setAttribute("aria-label", `Dreidel, hard room 10, ${HN[9]}: ${st}`);
  });
}
function sync() {
  if (panelsBuilt) vdUI(); // ⚙ Settings → "dim" switch changed
  document.body.classList.toggle("fireoff", !P.fire);
  aApply();
  const d = document.documentElement;
  d.dataset.theme = P.theme;
  document.body.classList.toggle("noanim", NOANIM());
  document.body.classList.toggle("nolights", !P.lights);
  $("lamp").setAttribute("aria-checked", P.theme == "light");
  document.querySelectorAll("#orns .orn").forEach((b) => {
    const i = +b.dataset.i,
      s = S[i],
      st = ["locked", "out — writeup in progress", "published — open writeup"][s];
    b.className = "orn" + (i == 24 ? " star" : "") + " s" + s;
    b.setAttribute("aria-label", `Room ${i}, ${NAMES[i]}: ${st}`);
  });
  renderCandles();
  dreSync();
  saveSettings();
  $("cAoc").textContent = S.filter((v) => v == 2).length;
  $("cSq").textContent = H.filter((v) => v == 2).length;
  panelSync();
}
function setTheme(t) {
  if (t != P.theme) SFX.sw(t == "light");
  P.theme = t;
  $("lh").classList.remove("on");
  $("lamp").classList.remove("hint");
  sync();
}
$("lamp").onclick = () => setTheme(P.theme == "dark" ? "light" : "dark");
/* hint */
setTimeout(() => {
  if (P.theme == "dark") {
    $("lamp").classList.add("hint");
    $("lh").classList.add("on");
    setTimeout(() => {
      $("lamp").classList.remove("hint");
      $("lh").classList.remove("on");
    }, 9000);
  }
}, 1500);
