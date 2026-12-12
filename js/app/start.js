/* start-up, once every file is loaded: center the view, show the scroll hint, start the dreidel, apply the language,
   fit everything to the screen and tell the waiting screen (js/loader.js) that the cabin is ready.
   Loops and timers start here, not in their own files: the files load one by one, and a frame or a timer could
   otherwise run before the later files it calls into are there. */
requestAnimationFrame(frame); // snow
requestAnimationFrame(twLoop); // twinkling lights
setTimeout(playSync, 700); // music, if it was on
centerView();
requestAnimationFrame(centerView);
addEventListener("load", centerView);
setTimeout(() => {
  if (maxS() > 6) {
    $("shint").classList.add("on");
    if (window.hvSet) hvSet("");
    $("sl").classList.add("pulse");
    $("sr").classList.add("pulse");
    hintT = setTimeout(hideHint, 9000);
  }
}, 1400);
if (D3()) initDre();
requestAnimationFrame(dreLoop);
applyLang();
window.fitReady = 1;
fitAll();
Promise.resolve(sidesP).then(() => window.cabinReady && window.cabinReady());
/* phones and narrow screens have no "?" button and no hover: each thing you can tap (the window, the cat, the fireplace,
   the lit candles) glows for a moment when it comes into view, the first two times in a visit */
if (SMALL() && window.IntersectionObserver) {
  let seen = {};
  try {
    seen = JSON.parse(sessionStorage.getItem("cabin.pk") || "{}");
  } catch (e) {}
  let fading = 0; // body.pkf slows the glows' fades while one is shown
  const glow = (id) => {
    const els = id == "cg" ? [...document.querySelectorAll("#cg .cdl.pub")] : [$(id)];
    fading++;
    document.body.classList.add("pkf");
    els.forEach((e) => e.classList.add("pk"));
    setTimeout(() => els.forEach((e) => e.classList.remove("pk")), 3000);
    setTimeout(() => --fading || document.body.classList.remove("pkf"), 4300);
  };
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        const id = en.target.id;
        if (!en.isIntersecting || document.body.classList.contains("wopen")) return;
        if ((seen[id] = (seen[id] || 0) + 1) >= 2) io.unobserve(en.target);
        try {
          sessionStorage.setItem("cabin.pk", JSON.stringify(seen));
        } catch (e) {}
        setTimeout(() => glow(id), 400);
      }),
    { threshold: 0.4 }, // the cat is wider than a phone screen, so it never shows 60% of itself
  );
  setTimeout(() => ["win", "cat", "fp", "cg"].forEach((id) => (seen[id] || 0) < 2 && $(id) && io.observe($(id))), 2200);
}
/* the Rooms button glows a few times at the start, while the lamp hint shows, so the plain way to every writeup is seen at once */
setTimeout(() => {
  if (document.body.classList.contains("wopen") || openP == "rpanel") return;
  $("rbtn").classList.add("hint");
  setTimeout(() => $("rbtn").classList.remove("hint"), 5600);
}, 1500);
