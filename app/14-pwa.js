/* Licentia - web shell: history-API back button, offline cache, install */
(function(){
'use strict';
var A = window.APP;

/* ---- offline: cache the whole app on first load ---- */
if ('serviceWorker' in navigator){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
}

/* ---- keep the browser's own background on the app's current theme ---- */
function paintEdge(){
  var bg = getComputedStyle(document.body).getPropertyValue('--bg');
  if (bg) document.documentElement.style.background = bg.trim();
}
paintEdge();
new MutationObserver(paintEdge).observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'data-night'] });

/* ---- back button ----
   Every in-app step is a real history entry, so the phone/browser back
   gesture walks the app's own stack (window.__back pops it) and only leaves
   the site from the root screen. Nothing here changes what a screen shows. */
if (window.history && history.pushState){
  var cur = location.hash || '#/home';
  function note(h){ cur = h || location.hash || '#/home'; }
  window.addEventListener('hashchange', function(){ note(location.hash); });
  window.__webGo = function(h){
    note(h);
    history.pushState({ licentia: 1 }, '', h);
    A.render();
  };
  window.addEventListener('popstate', function(){
    var overlay = document.getElementById('ovl');
    var handled = window.__back();
    if (overlay && handled){
      /* back closed a sheet: stay on the same screen, restore its entry */
      history.pushState({ licentia: 1 }, '', cur);
      A.render();
    }
  });
}
})();
