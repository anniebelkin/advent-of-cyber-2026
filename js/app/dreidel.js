/* the 3D dreidel (three.js) */
/* 3D dreidel */
let dr = null;
function initDre() {
  if (!window.THREE || dr) return;
  try {
    const c = $("dre"),
      R = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
    R.setPixelRatio(Math.min(2, devicePixelRatio));
    R.setSize(220, 280, false);
    const sc = new THREE.Scene(),
      cam = new THREE.PerspectiveCamera(28, 220 / 280, 0.1, 50);
    cam.position.set(0, 2.4, 9);
    cam.lookAt(0, 1.3, 0);
    const amb = new THREE.AmbientLight(0xffe6c8, 0.5),
      dl = new THREE.DirectionalLight(0xfff0d8, 0.65),
      pl = new THREE.PointLight(0xffa050, 0.45, 20);
    dl.position.set(3, 6, 5);
    pl.position.set(-4, 2, 3);
    sc.add(amb, dl, pl);
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a3e1c, roughness: 0.5, metalness: 0.15 }),
      brass = new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: 0.3, metalness: 0.8 });
    const mats = ["נ", "ג", "ה", "ש"].map((l) => {
      const k = document.createElement("canvas");
      k.width = k.height = 128;
      const g = k.getContext("2d");
      g.fillStyle = "#7a4a24";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#d9a93a";
      g.lineWidth = 4;
      g.strokeRect(8, 8, 112, 112);
      g.fillStyle = "#f3d27a";
      g.font = "700 78px Heebo,serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(l, 64, 70);
      return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(k), roughness: 0.45, metalness: 0.2 });
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), [mats[0], mats[2], wood, wood, mats[1], mats[3]]);
    body.position.y = 1.35;
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.707, 0.04, 0.85, 4), wood);
    cone.rotation.y = Math.PI / 4;
    cone.position.y = 0.425;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12), brass);
    h.position.y = 2.15;
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), brass);
    kn.position.y = 2.5;
    const g = new THREE.Group();
    g.add(body, cone, h, kn);
    const t = new THREE.Group();
    t.add(g);
    t.scale.setScalar(0.8);
    sc.add(t);
    const sh = new THREE.Mesh(
      new THREE.CircleGeometry(0.6, 24),
      new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.35 }),
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.01;
    sc.add(sh);
    dr = { R, sc, cam, g, t, amb, rot: 0.5, pa: 0, t0: performance.now(), last: performance.now() };
  } catch (e) {
    window.THREE = 0;
  }
}
function dreLoop(now) {
  requestAnimationFrame(dreLoop);
  if (!dr || !D3() || document.getElementById("modal").classList.contains("on") || (NOANIM() && now - dr.drawn < 500)) {
    if (dr) dr.last = now;
    return;
  }
  dr.drawn = now;
  const dt = Math.min(0.05, (now - dr.last) / 1000);
  dr.last = now;
  const rm = NOANIM();
  let spd = 0,
    tilt = 1.35;
  if (H[9] == 2) {
    if (!rm) {
      spd = 0.6;
      tilt = 0.06;
    } else tilt = 0.06;
  } else if (dr.one && !rm) {
    const e = (now - dr.one) / 1000;
    if (e < 0.7) {
      const u = e / 0.7;
      tilt = 1.35 - 1.29 * u;
      spd = 0.6 * u;
    } else {
      const c = e - 0.7 + 1.5;
      if (c < 5.5) {
        spd = 0.6;
        tilt = 0.06;
      } else if (c < 8) {
        const u = (c - 5.5) / 2.5;
        spd = 0.6 * (1 - u);
        tilt = 0.06 + 0.45 * u * u;
      } else if (c < 9.4) {
        const u = (c - 8) / 1.4;
        tilt = 0.5 + 0.85 * u * u;
      } else if (c < 10.4) tilt = 1.35;
      else dr.one = 0;
    }
  }
  dr.rot += spd * dt * 12;
  if (spd > 0) dr.pa += dt * (7 + tilt * 12);
  dr.g.rotation.y = dr.rot;
  dr.t.rotation.z = tilt * Math.cos(dr.pa);
  dr.t.rotation.x = tilt * Math.sin(dr.pa);
  dr.amb.intensity = P.theme == "dark" ? 0.4 : 0.85;
  dr.R.render(dr.sc, dr.cam);
}
["dre", "dreimg"].forEach((id) => {
  const el = $(id);
  el.addEventListener("mouseenter", () => $("wten").classList.add("pulse"));
  el.addEventListener("mouseleave", () => $("wten").classList.remove("pulse"));
  el.addEventListener("click", () => {
    if (COARSE && H[9] > 0 && !el._pv) {
      // phones: the first tap previews (names it above the scroll bar), the second opens
      el._pv = setTimeout(() => ((el._pv = 0), hvSet("")), 4000);
      hvSet(hvText(el));
      return;
    }
    clearTimeout(el._pv);
    el._pv = 0;
    hvSet("");
    clickH(9, el);
  });
  onActivate(el, () => clickH(9, el));
});
