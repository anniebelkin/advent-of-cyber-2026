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
