/* Licentia - welcome, home, about */
(function(){
'use strict';
var A = window.APP, S = A.S, t = A.t, ico = A.ico;

/* ===== welcome =================================================== */
var slide = 0;
var SLIDES = [
  { t:'w1t', a:'w1a', b:'w1b' },
  { t:'w2t', a:'w2a', b:'w2b' },
  { t:'w3t', a:'w3a', b:'w3b' },
  { t:'w4t', a:'w4a', b:'w4b' },
  { t:'w5t', a:'w5a', b:'w5b' }
];
function viewWelcome(){
  var s = SLIDES[slide], last = slide === SLIDES.length - 1;
  var dots = '';
  for (var i = 0; i < SLIDES.length; i++) dots += '<i class="' + (i === slide ? 'on' : '') + '"></i>';
  return '<div class="welcome" id="welc">' +
    '<button class="skip" id="wskip">' + t('w.skip') + '</button>' +
    '<div class="slides">' +
      '<img src="appicon.png" alt="' + A.NAME + '">' +
      '<div class="kick">' + A.NAME.toUpperCase() + ' · ' + t('w.kick') + '</div>' +
      '<h1 class="h1 en">' + t(s.t) + '</h1>' +
      '<div class="h2 ar" style="margin-bottom:8px">' + t(s.a) + '</div>' +
      '<p class="p">' + t(s.b) + '</p>' +
    '</div>' +
    '<div class="dots">' + dots + '</div>' +
    '<button class="btn primary" id="wnext">' + (last ? t('w.start') : t('w.next')) + '</button>' +
  '</div>';
}
window.afterRenderWelcome = function(){
  var w = document.getElementById('welc');
  var next = document.getElementById('wnext');
  var skip = document.getElementById('wskip');
  function finish(){ S.onboarded = true; slide = 0; A.save(); A.go('#/home'); }
  next.onclick = function(){
    if (slide === SLIDES.length - 1) return finish();
    slide++; A.render();
  };
  skip.onclick = finish;
  var x0 = null;
  w.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
  w.addEventListener('touchend', function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0 && slide < SLIDES.length - 1) { slide++; A.render(); }
    if (dx > 0 && slide > 0) { slide--; A.render(); }
  }, {passive:true});
};

/* ===== home ====================================================== */
var ART = {
  medsurg:  ['#C97B5A','#6B2E1F','#190E0B'],
  maternal: ['#C9A94E','#6B4F14','#1A1410'],
  peds:     ['#D98A6A','#7A3A24','#1A100C'],
  fund:     ['#6FA98C','#2F5B47','#0D1A15'],
  mgmt:     ['#8C86D9','#3F3A7A','#12101F'],
  critical: ['#D96A6A','#7A2A2A','#190D0D'],
  pharm:    ['#5FA8C4','#265A6E','#0B1A20'],
  psych:    ['#A77FD9','#4E2F7A','#160F21'],
  community:['#9CBF6A','#4E6B2F','#131A0B']
};
window.ART = ART;

function chip(icon, n, cls){
  return '<span class="chip ' + (cls || '') + '">' + ico(icon, 16, 2) + '<b class="n">' + n + '</b></span>';
}

function bankRow(k){
  var c = A.COUNT[k] || 0, best = A.bestOf(k), pct = best;
  var tags = (A.C.sections[k] && A.C.sections[k].tags || []).slice(0, 2).map(function(x){
    return '<span class="tag en">' + x + '</span>';
  }).join(' ');
  return '<button class="card" data-go="#/study/' + k + '" style="width:100%;text-align:inherit;margin-bottom:10px">' +
    '<div class="row" style="padding:0">' +
      '<span class="itile">' + ico(A.CATINFO[k].ic, 22, 1.9) + '</span>' +
      '<span class="txt">' +
        '<span class="rt en" style="display:block">' + A.catEn(k) + '</span>' +
        '<span class="rs' + (A.lang() === 'ar' ? ' ar' : '') + '" style="display:block">' +
          (A.lang() === 'ar' ? A.catName(k) + ' · ' + c : c + ' ' + t('prac.uQ')) + '</span>' +
        '<span style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">' + tags + '</span>' +
      '</span>' +
      '<span class="ringwrap" style="width:52px;height:52px">' + A.ring(pct / 100, 52, 5) +
        '<span class="rv" style="font-size:.68rem">' + (best ? best + '%' : '—') + '</span></span>' +
    '</div></button>';
}

function viewHome(){
  var lvl = A.levelOf(S.xp), pts = A.levelPts(S.xp);
  var goal = S.goal || 10;
  var todayN = (S.dailyDay === A.today()) ? S.daily : 0;
  var gp = Math.min(1, todayN / goal);
  var last = S.lastBank && A.CATINFO[S.lastBank] ? S.lastBank : null;
  var wc = A.wrongCount();
  var newBank = A.CATS.filter(function(k){ return !A.bestOf(k) && k !== last; })[0] || A.CATS[0];

  var plan =
    '<div class="card">' +
      '<div class="card-h"><div><div class="card-t">' + t('plan.t') + '</div><div class="card-s">' + t('plan.s') + '</div></div></div>' +
      '<div class="divider"></div>' +
      '<button class="row" data-go="' + (last ? '#/study/' + last : '#/study/' + A.CATS[0]) + '">' +
        '<span class="itile sm">' + ico('play', 18, 1.9) + '</span>' +
        '<span class="txt"><span class="rt">' + t('plan.r1') + '</span>' +
        '<span class="rs en" style="display:block">' + (last ? A.catEn(last) : A.catEn(A.CATS[0])) + '</span></span>' +
        '<span class="chev">' + A.chev() + '</span></button>' +
      '<button class="row" data-go="#/quiz/wrong">' +
        '<span class="itile sm">' + ico('alert', 18, 1.9) + '</span>' +
        '<span class="txt"><span class="rt">' + t('plan.r2') + '</span>' +
        '<span class="rs" style="display:block">' + (wc ? wc + ' ' + t('prac.n').replace('{n}','') : t('prac.wrongS0')) + '</span></span>' +
        '<span class="chev">' + A.chev() + '</span></button>' +
      '<button class="row" data-go="#/study/' + newBank + '">' +
        '<span class="itile sm">' + ico('layers', 18, 1.9) + '</span>' +
        '<span class="txt"><span class="rt">' + t('plan.r3') + '</span>' +
        '<span class="rs en" style="display:block">' + A.catEn(newBank) + '</span></span>' +
        '<span class="chev">' + A.chev() + '</span></button>' +
      '<button class="btn primary sm" style="margin-top:12px" data-go="' +
        (last ? '#/study/' + last : '#/study/' + A.CATS[0]) + '">' + t('plan.start') + '</button>' +
    '</div>';

  return '<div class="screen page-fade">' +
    '<div class="topbar">' +
      '<div class="who"><div class="hello">' + t('hello') + '</div><div class="name">' + A.NAME + '</div></div>' +
      '<button class="iconbtn" data-go="#/about" aria-label="about">' + ico('shield', 20, 1.9) + '</button>' +
      chip('flame', S.streak || 0, 'gold') + chip('bolt', S.xp || 0) +
    '</div>' +

    '<div class="hero"><img src="appicon.png" alt="' + A.NAME + '"></div>' +

    '<div class="card">' +
      '<div class="level"><span class="lv">' + t('level', {n:lvl}) + '</span>' +
      '<span class="pts">' + t('pts', {a:pts, b:100}) + '</span></div>' +
      '<div class="bar" style="margin-top:12px"><i style="width:' + pts + '%"></i></div>' +
    '</div>' +

    '<button class="btn primary" style="margin-bottom:12px" data-go="' +
      (last ? '#/study/' + last : '#/study/' + A.CATS[0]) + '">' +
      ico('bolt', 20, 2) + '<span>' + t('continue') + (last ? ': ' : '') +
      (last ? '<span class="en">' + A.catEn(last) + '</span>' : '') + '</span></button>' +

    '<div class="card"><div class="goal">' +
      '<div class="gtxt"><div class="card-t">' + t('goal.t') + '</div>' +
      '<div class="card-s">' + t('goal.s', {n:goal}) + '</div></div>' +
      '<div class="ringwrap">' + A.ring(gp, 74, 7) + '<div class="rv">' + todayN + '/' + goal + '</div></div>' +
    '</div></div>' +

    '<div class="tools">' +
      '<button class="tool" data-go="#/flash"><span class="itile">' + ico('cards', 20, 1.9) + '</span>' + t('tool.flash') + '</button>' +
      '<button class="tool" data-go="#/quiz/wrong"><span class="itile">' + ico('alert', 20, 1.9) + '</span>' + t('tool.wrong') + '</button>' +
      '<button class="tool" data-go="#/quiz/quick"><span class="itile">' + ico('bolt', 20, 1.9) + '</span>' + t('tool.quick') + '</button>' +
    '</div>' +

    plan +

    '<div class="sect"><span>' + t('banks.t') + '</span><small>' + t('banks.s', {n:A.TOTAL, c:A.CATS.length}) + '</small></div>' +
    A.CATS.map(bankRow).join('') +
  '</div>' + A.tabbar('home');
}

/* ===== about ===================================================== */
function viewAbout(){
  return '<div class="screen page-fade">' +
    A.header(t('about'), true) +
    '<div class="hero" style="margin-top:6px"><img src="appicon.png" alt=""></div>' +
    '<div class="center" style="margin-bottom:14px"><div class="h2">' + A.NAME + '</div>' +
      '<div class="small en">' + A.SUB + '</div></div>' +

    '<div class="card"><div class="card-t" style="margin-bottom:6px">' + t('about.what') + '</div>' +
      '<p class="body">' + t('about.body') + '</p></div>' +

    '<div class="card"><div class="devrow">' +
      '<img class="devav" src="appicon.png" alt="">' +
      '<div class="devtx"><div class="devn">Yusuf Abd El-hamid</div>' +
      '<div class="devr">' + t('about.dev') + '</div></div></div>' +
      '<a class="devmail" href="mailto:yusufabdelhamid489@gmail.com">' +
        '<span class="dmi">' + ico('mail', 18, 1.8) + '</span>' +
        '<span class="ad" dir="ltr">yusufabdelhamid489@gmail.com</span>' +
      '</a></div>' +

    '<div class="foot">' + A.NAME + ' · ' + t('set.version', {v:A.VERSION}) + '</div>' +
  '</div>';
}

A.view('welcome', viewWelcome);
A.view('home', viewHome);
A.view('about', viewAbout);

/* hooks */
var origAfter = window.afterRender;
window.afterRender = function(name, arg){
  if (name === 'welcome') window.afterRenderWelcome();
  if (origAfter) origAfter(name, arg);
};
})();
