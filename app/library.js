/* Licentia - practice, terms, flashcards, progress, settings */
(function(){
'use strict';
var A = window.APP, S = A.S, t = A.t, ico = A.ico;

/* ===== practice ================================================== */
function viewPractice(){
  var wc = A.wrongCount();
  var acts = [
    { h:'#/quiz/quick', ic:'bolt',  t:'prac.quick', s:t('prac.quickS') },
    { h:'#/quiz/wrong', ic:'alert', t:'prac.wrong', s:wc ? t('prac.wrongS', {n:wc}) : t('prac.wrongS0') },
    { h:'#/quiz/exam',  ic:'target',t:'prac.exam',  s:t('prac.examS', {n:A.TOTAL}) }
  ];
  return '<div class="screen page-fade">' +
    '<div style="padding:8px 4px 14px"><div class="h1">' + t('prac.t') + '</div>' +
      '<div class="small">' + t('prac.s') + '</div></div>' +
    acts.map(function(a){
      return '<button class="card" style="width:100%;text-align:inherit;display:block" data-go="' + a.h + '">' +
        '<div class="row" style="padding:0">' +
          '<span class="itile lg">' + ico(a.ic, 24, 1.9) + '</span>' +
          '<span class="txt"><span class="rt">' + t(a.t) + '</span><span class="rs" style="display:block">' + a.s + '</span></span>' +
          '<span class="chev">' + A.chev() + '</span></div></button>';
    }).join('') +
    '<div class="sect"><span>' + t('prac.sect') + '</span><small class="cnt"><b>' + A.CATS.length + '</b><span>' + t('prac.uS') + '</span></small></div>' +
    A.CATS.map(function(k){
      return '<button class="card" style="width:100%;text-align:inherit;display:block;margin-bottom:10px" data-go="#/quiz/bank/' + k + '">' +
        '<div class="row" style="padding:0">' +
          '<span class="itile">' + ico(A.CATINFO[k].ic, 22, 1.9) + '</span>' +
          '<span class="txt"><span class="rt en">' + A.catEn(k) + '</span>' +
          '<span class="rs' + (A.lang() === 'ar' ? ' ar' : '') + '" style="display:block">' +
            (A.lang() === 'ar' ? A.catName(k) : ((A.C.sections[k] && A.C.sections[k].tags) || []).join(' · ')) + '</span></span>' +
          '<span class="chipn nowrap"><b>' + A.COUNT[k] + '</b><span>' + t('prac.uQ') + '</span></span>' +
          '<span class="chev">' + A.chev() + '</span></div></button>';
    }).join('') +
  '</div>' + A.tabbar('practice');
}

/* ===== terms ===================================================== */
function termSheet(en){
  var tm = A.TERMBY[String(en).toLowerCase()];
  if (!tm) return;
  S.readTerms[tm.en] = 1; A.save();
  var isAr = A.lang() === 'ar';
  A.sheet('<div class="st en">' + tm.en + '</div>' +
    '<div class="sa">' + (isAr ? tm.ar + ' · ' : '') + A.catName(tm.sec) + '</div>' +
    '<p>' + (isAr ? tm.defAr : tm.defEn) + '</p>' +
    (isAr ? '<p class="en" style="direction:ltr;text-align:left;color:var(--muted);margin-top:10px">' + tm.defEn + '</p>' : '') +
    '<button class="btn primary sm" style="margin-top:16px" data-close="1">' + t('common.ok') + '</button>');
}

function termTile(tm){
  return '<div class="tcell"><button class="tile" data-term="' + tm.en + '">' +
    '<span class="te">' + tm.en + '</span><span class="td"></span>' +
    '<span class="ta">' + t('terms.tap') + '</span></button></div>';
}

function viewTerms(){
  var q = (window.__termQuery || '').trim().toLowerCase();
  var list = A.TERMS.filter(function(tm){
    if (!q) return true;
    return (tm.en + ' ' + tm.ar + ' ' + tm.defAr + ' ' + tm.defEn).toLowerCase().indexOf(q) >= 0;
  });
  var groups = '';
  A.CATS.forEach(function(k){
    var sub = list.filter(function(tm){ return tm.sec === k; });
    if (!sub.length) return;
    groups += '<div class="sect"><span>' + A.catName(k) + '</span><small class="en">' + sub.length + '</small></div>' +
      '<div class="tgrid">' + sub.map(termTile).join('') + '</div>';
  });
  if (!groups) groups = '<div class="card center" style="padding:26px">' + t('terms.none') + '</div>';

  return '<div class="screen page-fade">' +
    '<div style="padding:8px 4px 14px"><div class="small">' + t('terms.n', {n:A.TERMS.length}) + '</div>' +
      '<div class="h1">' + t('terms.t') + '</div></div>' +
    '<button class="flash" data-go="#/flash" style="width:100%;text-align:inherit">' +
      '<span class="itile">' + ico('cards', 20, 1.9) + '</span>' +
      '<span class="txt" style="flex:1"><span class="rt" style="display:block">' + t('terms.flash') + '</span>' +
      '<span class="rs" style="display:block">' + t('terms.flashS') + '</span></span>' +
      '<span class="chev">' + A.chev() + '</span></button>' +
    '<div class="search">' + ico('search', 18, 2) +
      '<input id="tq" type="search" placeholder="' + t('terms.search') + '" value="' + (window.__termQuery || '') + '">' +
    '</div>' +
    '<div id="tlist">' + groups + '</div>' +
  '</div>' + A.tabbar('terms');
}

/* ===== flashcards =============================================== */
var fcard = 0, fflip = false;
function viewFlash(){
  var list = A.TERMS, tm = list[fcard % list.length];
  return '<div class="screen page-fade" style="padding-bottom:24px">' +
    A.header(t('flash.t'), true) +
    '<div class="card" style="min-height:calc(100vh - 320px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px" id="fcard">' +
      (fflip
        ? (A.lang() === 'ar'
            ? '<div class="h2" style="margin-bottom:8px">' + tm.ar + '</div><p class="body">' + tm.defAr + '</p>' +
              '<p class="small en" style="direction:ltr;margin-top:10px">' + tm.defEn + '</p>'
            : '<div class="h2 en" style="margin-bottom:8px;direction:ltr">' + tm.en + '</div><p class="body">' + tm.defEn + '</p>')
        : '<div class="h1 en" style="font-size:1.3rem;margin-bottom:6px">' + tm.en + '</div>' +
          '<div class="small">' + A.catName(tm.sec) + '</div>' +
          '<div class="small" style="margin-top:16px">' + t('flash.flip') + '</div>') +
    '</div>' +
    '<div class="btn-row"><button class="btn ghost" id="fprev">' + t('flash.prev') + '</button>' +
      '<button class="btn primary" id="fnext">' + t('flash.next') + '</button></div>' +
    '<div class="foot ltr">' + ((fcard % list.length) + 1) + ' / ' + list.length + '</div>' +
  '</div>';
}

/* ===== progress ================================================= */
function sumAnswered(){
  var n = 0; S.quizzes.forEach(function(q){ n += q.n; });
  return n;
}
function badges(){
  var lvl = A.levelOf(S.xp);
  var anyHigh = S.quizzes.some(function(q){ return q.pct >= 80; });
  var allBanks = A.CATS.every(function(k){ return A.bestOf(k) > 0; });
  var termsRead = A.countObj(S.readTerms);
  return [
    { k:'badge.first',  ok:S.quizzes.length >= 1, ic:'play' },
    { k:'badge.ten',    ok:sumAnswered() >= 10,    ic:'list' },
    { k:'badge.fifty',  ok:sumAnswered() >= 50,    ic:'layers' },
    { k:'badge.level3', ok:lvl >= 3,                ic:'trophy' },
    { k:'badge.acc80',  ok:anyHigh,                 ic:'target' },
    { k:'badge.streak3',ok:(S.streak || 0) >= 3,    ic:'flame' },
    { k:'badge.allbanks',ok:allBanks,               ic:'book' },
    { k:'badge.terms',  ok:termsRead >= 20,         ic:'cards' }
  ];
}
function viewProgress(){
  var lvl = A.levelOf(S.xp), pts = A.levelPts(S.xp);
  var stats = [
    { v:lvl, k:t('prog.level') },
    { v:S.xp || 0, k:t('prog.xp') },
    { v:S.streak || 0, k:t('prog.streak') },
    { v:S.quizzes.length, k:t('prog.quizzes') }
  ];
  var wc = A.wrongCount();
  return '<div class="screen page-fade">' +
    '<div style="padding:8px 4px 14px"><div class="h1">' + t('prog.t') + '</div>' +
      '<div class="small">' + t('level', {n:lvl}) + ' · ' + t('pts', {a:pts, b:100}) + '</div></div>' +
    '<div class="stats">' + stats.map(function(s){
      return '<div class="stat"><div class="card"><div class="v">' + s.v + '</div><div class="k">' + s.k + '</div></div></div>';
    }).join('') + '</div>' +

    '<div class="sect"><span>' + t('prog.sect') + '</span><small>' + A.CATS.length + '</small></div>' +
    A.CATS.map(function(k){
      var b = A.bestOf(k);
      return '<div class="card" style="margin-bottom:10px">' +
        '<div class="row" style="padding:0">' +
          '<span class="itile sm">' + ico(A.CATINFO[k].ic, 18, 1.9) + '</span>' +
          '<span class="txt"><span class="rt en" style="display:block">' + A.catEn(k) + '</span>' +
          '<span class="rs">' + (b ? t('prog.best', {p:b}) : t('prog.notyet')) + '</span></span>' +
          '<span class="small">' + A.COUNT[k] + '</span></div>' +
        '<div class="bar thin" style="margin-top:10px"><i style="width:' + b + '%"></i></div>' +
      '</div>';
    }).join('') +

    '<div class="sect"><span>' + t('prog.mistakes') + '</span><small>' + wc + '</small></div>' +
    '<div class="card"><div class="row" style="padding:0">' +
      '<span class="itile">' + ico('alert', 20, 1.9) + '</span>' +
      '<span class="txt"><span class="rt">' + t('prac.wrong') + '</span>' +
      '<span class="rs">' + (wc ? t('prac.wrongS', {n:wc}) : t('prac.wrongS0')) + '</span></span>' +
      '<button class="btn sm ghost" style="width:auto;padding:0 14px" data-go="#/quiz/wrong">' + t('prog.openMistakes') + '</button>' +
    '</div></div>' +

    '<div class="sect"><span>' + t('prog.badges') + '</span></div>' +
    '<div class="card"><div class="badges">' + badges().map(function(b){
      return '<div class="badge' + (b.ok ? '' : ' locked') + '">' +
        '<div class="bi">' + ico(b.ic, 22, 1.9) + '</div><div class="bl">' + t(b.k) + '</div></div>';
    }).join('') + '</div></div>' +
  '</div>' + A.tabbar('progress');
}

/* ===== settings ================================================= */
var THEMES = [
  { k:'royal',    n:'Royal',    bg:'#150d2e', s:'#20164a', p:'#b9a5ff' },
  { k:'oled',     n:'OLED',     bg:'#000000', s:'#0e0e12', p:'#3fd0c0' },
  { k:'ocean',    n:'Ocean',    bg:'#06202b', s:'#0b3140', p:'#38d0e8' },
  { k:'midnight', n:'Midnight', bg:'#0a1322', s:'#101d34', p:'#2cc5b1' },
  { k:'clinical', n:'Clinical', bg:'#f2f7fa', s:'#ffffff', p:'#0b6e8a' },
  { k:'sand',     n:'Sand',     bg:'#f3ede1', s:'#fffcf6', p:'#0f7a63' },
  { k:'arctic',   n:'Arctic',   bg:'#eef5fb', s:'#ffffff', p:'#0b6fb8' }
];
var ACCENTS = [
  { k:'auto', n:'', c:'' },
  { k:'purple', n:'', c:'#b9a5ff' },
  { k:'teal', n:'', c:'#3fd0c0' },
  { k:'blue', n:'', c:'#6ea8ff' },
  { k:'gold', n:'', c:'#e2b865' },
  { k:'rose', n:'', c:'#ff8fb1' }
];

function seg(key, opts, cur, fmt){
  return '<div class="seg">' + opts.map(function(o){
    return '<button data-set="' + key + '" data-val="' + o.v + '" class="' + (String(cur) === String(o.v) ? 'on' : '') + '">' + (fmt ? fmt(o) : o.l) + '</button>';
  }).join('') + '</div>';
}
function toggle(key, val, label){
  return '<div class="row"><span class="txt"><span class="rt">' + label + '</span></span>' +
    '<span class="switch ' + (val ? 'on' : '') + '" data-toggle="' + key + '"><i></i></span></div>';
}

function viewSettings(){
  return '<div class="screen page-fade">' +
    '<div style="padding:8px 4px 14px"><div class="h1">' + t('set.t') + '</div></div>' +

    '<div class="card"><div class="card-t" style="margin-bottom:10px">' + t('set.lang') + '</div>' +
      '<div class="seg"><button data-lang="ar" class="' + (A.lang() === 'ar' ? 'on' : '') + '">' + t('lang.ar') + '</button>' +
      '<button data-lang="en" class="' + (A.lang() === 'en' ? 'on' : '') + '">' + t('lang.en') + '</button></div></div>' +

    '<div class="card"><div class="card-t" style="margin-bottom:10px">' + t('set.theme') + '</div>' +
      '<div class="themes">' + THEMES.map(function(th){
        return '<div class="theme"><button class="sw ' + (S.theme === th.k ? 'on' : '') + '" data-theme-pick="' + th.k + '">' +
          '<span class="pv" style="background:' + th.bg + '">' +
            '<b style="background:' + th.s + '"></b><b style="background:' + th.p + '"></b></span>' + th.n + '</button></div>';
      }).join('') + '</div>' +
      '<div class="card-s" style="margin:14px 0 8px">' + t('set.accent') + '</div>' +
      '<div class="themes acc">' + ACCENTS.map(function(a){
        var pill = a.k === 'auto'
          ? '<span class="pv" style="background:var(--surface);border:1px dashed var(--border);align-items:center;justify-content:center">' +
              '<b style="background:var(--primary);height:8px;width:58%;border-radius:4px;flex:none"></b></span>'
          : '<span class="pv" style="background:' + a.c + '"></span>';
        return '<div class="theme"><button class="sw ' + (S.accent === a.k ? 'on' : '') + '" data-accent-pick="' + a.k + '">' +
          pill + (a.k === 'auto' ? '<span class="acl">' + t('set.auto') + '</span>' : '') + '</button></div>';
      }).join('') + '</div>' +
      toggle('night', S.night, t('set.night')) +
    '</div>' +

    '<div class="card"><div class="card-t" style="margin-bottom:10px">' + t('set.reading') + '</div>' +
      '<div class="card-s" style="margin-bottom:6px">' + t('set.size') + '</div>' +
      seg('base', [{v:15,l:t('size.small')},{v:16,l:t('size.normal')},{v:17.5,l:t('size.large')}], S.base) +
      '<div class="card-s" style="margin:12px 0 6px">' + t('set.lh') + '</div>' +
      seg('lh', [{v:1.6,l:'1.6'},{v:1.8,l:'1.8'},{v:2,l:'2.0'}], S.lh) +
    '</div>' +

    '<div class="card"><div class="card-t" style="margin-bottom:10px">' + t('set.study') + '</div>' +
      '<div class="card-s" style="margin-bottom:6px">' + t('set.goal') + '</div>' +
      seg('goal', [{v:5,l:'5'},{v:10,l:'10'},{v:20,l:'20'},{v:30,l:'30'}], S.goal) +
      '<div class="card-s" style="margin:12px 0 6px">' + t('set.timed') + '</div>' +
      seg('timed', [{v:0,l:t('set.off')},{v:20,l:'20'},{v:30,l:'30'},{v:45,l:'45'},{v:60,l:'60'}], S.timed) +
    '</div>' +

    '<div class="card">' +
      '<button class="row" data-go="#/about" style="padding:10px 0"><span class="txt"><span class="rt">' + t('set.about') + '</span></span><span class="chev">' + A.chev() + '</span></button>' +
    '</div>' +

    '<button class="btn danger" id="clear">' + ico('trash', 18, 1.9) + t('set.clear') + '</button>' +
    '<div class="foot">' + A.NAME + ' · ' + t('set.version', {v:A.VERSION}) + '</div>' +
  '</div>' + A.tabbar('settings');
}

/* ===== hooks ==================================================== */
window.afterRenderPractice = function(){};
window.afterRenderTerms = function(){
  var inp = document.getElementById('tq');
  if (inp){
    inp.oninput = function(){
      window.__termQuery = inp.value;
      var list = A.TERMS.filter(function(tm){
        var q = inp.value.trim().toLowerCase();
        if (!q) return true;
        return (tm.en + ' ' + tm.ar + ' ' + tm.defAr + ' ' + tm.defEn).toLowerCase().indexOf(q) >= 0;
      });
      var out = '';
      A.CATS.forEach(function(k){
        var sub = list.filter(function(tm){ return tm.sec === k; });
        if (!sub.length) return;
        out += '<div class="sect"><span>' + A.catName(k) + '</span><small class="en">' + sub.length + '</small></div>' +
          '<div class="tgrid">' + sub.map(termTile).join('') + '</div>';
      });
      document.getElementById('tlist').innerHTML = out || '<div class="card center" style="padding:26px">' + t('terms.none') + '</div>';
    };
  }
};
window.afterRenderFlash = function(){
  var c = document.getElementById('fcard');
  if (c) c.onclick = function(){ fflip = !fflip; A.render(); };
  var n = document.getElementById('fnext'), p = document.getElementById('fprev');
  if (n) n.onclick = function(){ fcard++; fflip = false; A.render(); };
  if (p) p.onclick = function(){ fcard = (fcard - 1 + A.TERMS.length) % A.TERMS.length; fflip = false; A.render(); };
};
window.afterRenderSettings = function(){
  var rep = document.getElementById('replay');
  if (rep) rep.onclick = function(){ S.onboarded = false; A.save(); A.go('#/welcome'); };
  var cl = document.getElementById('clear');
  if (cl) cl.onclick = function(){
    A.modal({ title:t('set.clearQ'), body:t('set.clearB'), ok:t('set.clearY'),
      onOk:function(){
        var keep = { lang:S.lang, theme:S.theme, accent:S.accent, night:S.night, reduce:S.reduce,
          base:S.base, arScale:S.arScale, enScale:S.enScale, lh:S.lh, hideAr:S.hideAr, hideEn:S.hideEn,
          termHint:S.termHint, goal:S.goal, timed:S.timed, onboarded:true };
        var fresh = A.blank();
        for (var k in keep) fresh[k] = keep[k];
        for (var k2 in fresh) S[k2] = fresh[k2];
        A.save(); A.render(); A.toast(t('set.done'));
      } });
  };
};

/* one delegated listener for every settings control */
document.addEventListener('click', function(e){
  var el = e.target.closest ? e.target.closest('[data-set],[data-toggle],[data-theme-pick],[data-accent-pick],[data-lang]') : null;
  if (!el) return;
  if (el.hasAttribute('data-set')){
    S[el.getAttribute('data-set')] = parseFloat(el.getAttribute('data-val'));
    A.save(); A.applyPrefs(); A.render();
  } else if (el.hasAttribute('data-toggle')){
    var tk = el.getAttribute('data-toggle');
    S[tk] = !S[tk]; A.save(); A.applyPrefs(); A.render();
  } else if (el.hasAttribute('data-theme-pick')){
    S.theme = el.getAttribute('data-theme-pick'); A.save(); A.applyPrefs(); A.render();
  } else if (el.hasAttribute('data-accent-pick')){
    S.accent = el.getAttribute('data-accent-pick'); A.save(); A.applyPrefs(); A.render();
  } else if (el.hasAttribute('data-lang')){
    A.setLang(el.getAttribute('data-lang')); A.render();
  }
});

/* term taps anywhere */
document.addEventListener('click', function(e){
  var el = e.target.closest ? e.target.closest('[data-term]') : null;
  if (el) { termSheet(el.getAttribute('data-term')); return; }
});

var prev = window.afterRender;
window.afterRender = function(name, arg){
  if (name === 'practice') window.afterRenderPractice();
  if (name === 'terms') window.afterRenderTerms();
  if (name === 'flash') window.afterRenderFlash();
  if (name === 'settings') window.afterRenderSettings();
  if (prev) prev(name, arg);
};

A.view('practice', viewPractice);
A.view('terms', viewTerms);
A.view('flash', viewFlash);
A.view('progress', viewProgress);
A.view('settings', viewSettings);
})();
