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
/* phones and narrow screens have no "?" button: once per visit the things you can tap glow for a moment, at the start
   and once more after the first swipe (the window and the tree are off screen at first) */
if (SMALL()) {
  let peeks = 0,
    st;
  const peek = () => {
    if (peeks++ >= 2 || document.body.classList.contains("wopen")) return;
    document.body.classList.add("hints", "peek");
    setTimeout(() => document.body.classList.remove("hints", "peek"), 3500);
  };
  try {
    peeks = sessionStorage.getItem("cabin.peek") ? 2 : 0;
    sessionStorage.setItem("cabin.peek", "1");
  } catch (e) {}
  setTimeout(peek, 2600);
  $("view").addEventListener("scroll", () => {
    clearTimeout(st);
    if (peeks == 1) st = setTimeout(peek, 350);
  }, { passive: true });
}
/* the Rooms button glows a few times at the start, while the lamp hint shows, so the plain way to every writeup is seen at once */
setTimeout(() => {
  if (document.body.classList.contains("wopen") || openP == "rpanel") return;
  $("rbtn").classList.add("hint");
  setTimeout(() => $("rbtn").classList.remove("hint"), 5600);
}, 1500);
