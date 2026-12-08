/* waiting screen: stays up until the scene, fonts and content are ready (at least ~1 s, at most ~9 s) */
(function(){
  var t0=Date.now(), ld=document.getElementById("ld"), shut=false;
  try{ var o=JSON.parse(localStorage.getItem("cabin.settings.v3")||"{}"); if(/^he/i.test(o.lang||navigator.language||"")) ld.querySelector("span").textContent="מדליקים את הבקתה…"; }catch(e){}
  function hide(){
    if(shut) return; shut=true;
    setTimeout(function(){ ld.classList.add("out"); document.dispatchEvent(new Event("cabin-shown")); }, Math.max(0,1100-(Date.now()-t0)));
  }
  var wait=function(p,ms){ return Promise.race([p, new Promise(function(r){ setTimeout(r,ms); })]); };
  var imgs=["pd","pl"].map(function(id){ var i=document.getElementById(id); return i.decode ? i.decode().catch(function(){}) : Promise.resolve(); });
  var app=new Promise(function(r){ window.cabinReady=r; });
  Promise.all([wait(app,9000), wait(Promise.all(imgs),9000), wait(document.fonts?document.fonts.ready:0,3000)]).then(hide,hide);
  setTimeout(hide,9500);
})();
