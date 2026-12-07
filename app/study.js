/* Licentia - study screen, quiz engine, result */
(function(){
'use strict';
var A = window.APP, S = A.S, t = A.t, ico = A.ico;

/* ===== study screen ============================================== */
function termBtn(k){
  var tm = A.TERMBY[String(k).toLowerCase()];
  return tm ? '<button class="k term" data-term="' + tm.en + '">' + k + '</button>'
            : '<span class="k">' + k + '</span>';
}

function blockHTML(b, cat){
  if (b.t === 'h'){
    return '<div class="blk-h"><div class="t"><b>' + b.title + '</b>' +
      (b.sub ? '<span class="en">' + b.sub + '</span>' : '') + '</div></div>';
  }
  if (b.t === 'def'){
    return '<div class="defs">' + b.items.map(function(it){
      return '<div class="def">' + termBtn(it.k) + '<span class="v">' + it.v + '</span></div>';
    }).join('') + '</div>';
  }
  if (b.t === 'p') return '<p class="para">' + b.text + '</p>';
  if (b.t === 'list') return '<ul class="bullets">' + b.items.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul>';
  if (b.t === 'steps'){
    return '<div class="steps">' + b.items.map(function(x, i){
      return '<div class="step"><span class="n">' + (i + 1) + '</span><div style="flex:1">' +
        '<div class="k">' + x.k + '</div><div class="v">' + x.v + '</div></div></div>';
    }).join('') + '</div>';
  }
  if (b.t === 'note') return '<div class="note">' + ico('info', 20, 1.9) + '<span>' + b.text + '</span></div>';
  if (b.t === 'compare'){
    return '<div class="cmp">' + [b.a, b.b].map(function(c){
      return '<div class="c"><b>' + c.title + '</b><ul>' + c.items.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
  }
  if (b.t === 'table'){
    return '<div class="tbl">' + b.rows.map(function(r){
      var tm = A.TERMBY[String(r[0]).toLowerCase()];
      var left = tm ? '<button class="en term" data-term="' + tm.en + '" style="text-align:left">' + r[0] + '</button>'
                    : '<span class="en">' + r[0] + '</span>';
      return '<div class="tr">' + left + '<span class="ar">' + r[1] + '</span></div>';
    }).join('') + '</div>';
  }
  return '';
}

function whyFor(q){
  var en = (A.lang() === 'en');
  var w = (en ? ((window.WHY_EN && window.WHY_EN[q.id]) || '') : ((window.WHY && window.WHY[q.id]) || ''));
  if (w) return w;
  if (en) return '';
  var e = (q.e || '').trim();
  if (e && q.el === 'ar') return e.split('|')[0].trim();
  return '';
}

function viewStudy(cat){
  if (!cat || !A.CATINFO[cat]) { cat = A.CATS[0]; }
  S.lastBank = cat; A.save();
  var sec = (A.C.sections[cat] || {blocks:[]});
  var marked = !!S.bookmarks[cat];
  var count = A.COUNT[cat] || 0;
  var best = A.bestOf(cat);
  var qs = A.Q.filter(function(x){ return x.c === cat; });

  return '<div class="screen page-fade" style="padding-bottom:24px">' +
    A.header(A.catEn(cat), true,
      '<button class="iconbtn" id="bmk" style="color:' + (marked ? 'var(--primary)' : 'var(--muted)') + '">' + ico('star', 19, 1.9) + '</button>') +
    '<div class="scrollline"><i id="sline"></i></div>' +

    '<div class="art">' +
      '<span class="glow"></span>' +
      '<svg class="arcs" viewBox="0 0 340 190" preserveAspectRatio="none">' +
        '<circle cx="262" cy="62" r="44" fill="none" stroke="currentColor" stroke-opacity=".30"/>' +
        '<circle cx="262" cy="62" r="70" fill="none" stroke="currentColor" stroke-opacity=".18"/>' +
        '<circle cx="262" cy="62" r="96" fill="none" stroke="currentColor" stroke-opacity=".10"/>' +
        '<circle cx="62" cy="122" r="3" fill="currentColor" fill-opacity=".45"/>' +
        '<circle cx="122" cy="58" r="2" fill="currentColor" fill-opacity=".35"/>' +
        '<circle cx="92" cy="162" r="2" fill="currentColor" fill-opacity=".3"/>' +
      '</svg>' +
      '<span class="ic">' + ico(A.CATINFO[cat].ic, 26, 1.7) + '</span>' +
      '<span class="cnt en">Questions ' + count + '</span>' +
      '<div class="at en">' + A.catEn(cat) + '</div>' +
      '<div class="as">' + (A.lang() === 'ar' ? A.catName(cat) + (best ? ' · ' + t('prog.best', {p:best}) : '') : (best ? t('prog.best', {p:best}) : '')) + '</div>' +
    '</div>' +

    '<div class="hint"><span class="itile">' + ico('info', 18, 1.9) + '</span><span>' + t('study.hint2') + '</span></div>' +

    '<div class="sect"><span>' + t('study.solved') + '</span><small class="cnt"><b>' + qs.length + '</b><span>' + t('prac.uQ') + '</span></small></div>' +

    qs.map(function(q, i){
      var why = whyFor(q);
      return '<div class="qcard">' +
        '<div class="qmeta"><span class="qn">' + (i + 1) + '</span><span class="qd en">' + A.catEn(cat) + '</span></div>' +
        '<div class="qstem en">' + q.s + '</div>' +
        '<div class="qans"><span class="lt">' + String.fromCharCode(65 + q.k) + '</span>' +
          '<span class="tx en">' + q.o[q.k] + '</span>' + ico('check', 16, 2.6) + '</div>' +
        (why ? '<div class="why"><span class="wk">' + t('study.why') + '</span><span class="wt">' + why + '</span></div>' : '') +
      '</div>';
    }).join('') +

    '<button class="btn primary" style="margin-top:10px" id="startq">' + ico('play', 18, 2) + t('startQuiz') + '</button>' +
    '<div class="foot">' + count + ' ' + t('about.nq') + (A.lang() === 'ar' ? ' · ' + A.catName(cat) : '') + '</div>' +
  '</div>';
}

/* ===== quiz ===================================================== */
var RUN = null, LAST = null;

function shuffle(a){
  for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
  return a;
}
function buildRun(mode, cat){
  var ids = [];
  if (mode === 'wrong') ids = Object.keys(S.wrong).filter(function(id){ return S.wrong[id] && A.byId[id]; });
  else if (mode === 'quick') ids = shuffle(A.Q.map(function(q){ return q.id; })).slice(0, 10);
  else if (mode === 'exam') ids = A.Q.map(function(q){ return q.id; });
  else ids = A.catQ(cat || A.CATS[0]).map(function(q){ return q.id; });
  return { mode:mode, cat:cat || null, ids:ids, i:0, ans:{}, sel:null, started:Date.now() };
}

function viewQuiz(mode, cat){
  if (!RUN || RUN.mode !== mode || (RUN.cat || '') !== (cat || '')) RUN = buildRun(mode, cat);
  if (!RUN.ids.length){
    return '<div class="screen">' + A.header(t('prac.t'), true) +
      '<div class="card center" style="padding:28px 16px"><div class="card-t">' + t('empty.wrongT') + '</div>' +
      '<p class="small" style="margin-top:6px">' + t('empty.wrongB') + '</p></div></div>';
  }
  var id = RUN.ids[RUN.i], q = A.byId[id];
  var n = RUN.ids.length, i = RUN.i;
  var opts = q.o.map(function(o, ix){
    var sel = RUN.sel === ix;
    return '<button class="opt' + (sel ? ' sel' : '') + '" data-opt="' + ix + '">' +
      '<span class="lt">' + String.fromCharCode(65 + ix) + '</span><span class="tx">' + o + '</span></button>';
  }).join('');

  return '<div class="screen" style="padding-bottom:96px">' +
    '<div class="qhead">' +
      '<button class="iconbtn" id="qx">' + ico('close', 20, 2) + '</button>' +
      '<div style="flex:1"><div class="qbar" style="margin:0"><i style="width:' + Math.round(i / n * 100) + '%"></i></div></div>' +
      '<span class="cnt">' + (i + 1) + '/' + n + '</span>' +
    '</div>' +
    '<div style="margin:6px 0 12px"><span class="tag en">' + (A.CATINFO[q.c] ? A.CATINFO[q.c].en : '') + '</span></div>' +
    '<div class="qstem en">' + q.s + '</div>' +
    opts +
    '<div class="qfoot"><button class="btn primary" id="qnext" ' + (RUN.sel === null ? 'disabled' : '') + '>' +
      (i === n - 1 ? t('q.finish') : t('q.next')) + '</button></div>' +
  '</div>';
}

function finishRun(){
  var correct = 0, wrongIds = [];
  RUN.ids.forEach(function(id){
    var q = A.byId[id], a = RUN.ans[id];
    if (a === q.k){ correct++; delete S.wrong[id]; S.correct[id] = 1; }
    else { S.wrong[id] = 1; wrongIds.push(id); }
  });
  var n = RUN.ids.length, pct = n ? Math.round(correct * 100 / n) : 0;
  var xp = correct * 10 + (pct >= 80 ? 20 : 0);
  S.xp += xp;
  A.bumpDay();
  if (S.dailyDay !== A.today()){ S.dailyDay = A.today(); S.daily = 0; }
  S.daily += n;
  if (RUN.mode === 'bank' && RUN.cat && pct > (S.best[RUN.cat] || 0)) S.best[RUN.cat] = pct;
  S.quizzes.unshift({ ts:Date.now(), n:n, correct:correct, pct:pct, mode:RUN.mode, cat:RUN.cat });
  S.quizzes = S.quizzes.slice(0, 40);
  A.save();
  LAST = { ids:RUN.ids.slice(), ans:RUN.ans, correct:correct, n:n, pct:pct, xp:xp, mode:RUN.mode, cat:RUN.cat };
  RUN = null;
  A.go('#/result', { replace:true });
}

function viewResult(){
  if (!LAST) return '<div class="screen">' + A.header(t('res.t'), true) +
    '<div class="card center" style="padding:28px">' + t('common.none') + '</div></div>';
  var L = LAST;
  var verdict = L.pct >= 80 ? t('res.great') : L.pct >= 60 ? t('res.good') : L.pct >= 40 ? t('res.mid') : t('res.low');
  var list = L.ids.map(function(id){
    var q = A.byId[id], a = L.ans[id], ok = a === q.k;
    var why = whyFor(q);
    var opts = q.o.map(function(o, ix){
      var cls = ix === q.k ? ' right' : (ix === a ? ' wrong' : '');
      return '<div class="opt' + cls + '" style="margin-bottom:8px"><span class="lt">' + String.fromCharCode(65 + ix) + '</span>' +
        '<span class="tx">' + o + '</span></div>';
    }).join('');
    return '<div class="card">' +
      '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">' +
        '<span class="itile sm" style="background:' + (ok ? 'rgba(79,224,168,.16)' : 'rgba(255,138,160,.16)') + ';color:' + (ok ? 'var(--success)' : 'var(--error)') + '">' +
          ico(ok ? 'check' : 'close', 16, 2.2) + '</span>' +
        '<span class="small en" style="flex:1">' + (A.CATINFO[q.c] ? A.CATINFO[q.c].en : '') + '</span></div>' +
      '<div class="qstem en" style="font-size:.95rem;margin-bottom:10px">' + q.s + '</div>' + opts +
      (why
        ? '<div class="expl"><div class="eh">' + t('q.expl') + '</div><p style="' + (A.lang() === 'ar' ? 'direction:rtl;text-align:right' : 'direction:ltr;text-align:left') + '">' + why + '</p></div>'
        : '') +
    '</div>';
  }).join('');

  return '<div class="screen page-fade">' +
    A.header(t('res.t'), true) +
    '<div class="card" style="padding:20px 16px">' +
      '<div class="score"><div class="ringwrap">' + A.ring(L.pct / 100, 156, 11) +
        '<div class="big"><b>' + L.pct + '%</b></div></div>' +
        '<div class="small" style="margin-top:8px">' + t('res.of', {c:L.correct, n:L.n}) + '</div>' +
        '<div class="verdict">' + verdict + '</div></div>' +
      '<div class="pills"><span class="chip">' + ico('bolt', 16, 2) + '<span class="ltr">' + t('res.xp', {n:L.xp}) + '</span></span>' +
        '<span class="chip gold">' + ico('flame', 16, 2) + t('res.streak', {n:S.streak || 1}) + '</span></div>' +
      '<div class="btn-row"><button class="btn ghost sm" data-go="#/home">' + t('res.home') + '</button>' +
        '<button class="btn primary sm" id="again">' + t('res.again') + '</button></div>' +
    '</div>' +
    '<div class="sect"><span>' + t('res.review') + '</span><small>' + L.n + '</small></div>' +
    list +
  '</div>';
}

A.view('study', viewStudy);
A.view('quiz', viewQuiz);
A.view('result', viewResult);

/* ===== hooks ==================================================== */
var scrollFn = null;
window.afterRenderStudy = function(){
  var line = document.getElementById('sline');
  if (scrollFn) window.removeEventListener('scroll', scrollFn);
  scrollFn = function(){
    var l = document.getElementById('sline');
    if (!l) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
    l.style.width = Math.round(p * 100) + '%';
  };
  window.addEventListener('scroll', scrollFn, {passive:true});
  scrollFn();
  var bm = document.getElementById('bmk');
  if (bm) bm.onclick = function(){
    S.bookmarks[currentCat()] = !S.bookmarks[currentCat()];
    A.save(); A.render();
    A.toast(S.bookmarks[currentCat()] ? t('common.saved') : '');
  };
  var st = document.getElementById('startq');
  if (st) st.onclick = function(){ A.go('#/quiz/bank/' + currentCat()); };
};
function currentCat(){
  var p = A.parse();
  return (p[0] === 'study' && p[1]) ? p[1] : A.CATS[0];
}

window.afterRenderQuiz = function(){
  var qx = document.getElementById('qx');
  if (qx) qx.onclick = function(){
    A.modal({ title:t('q.quit'), body:t('q.quitB'), ok:t('q.quitY'), cancel:t('q.quitN'),
      onOk:function(){ RUN = null; A.go('#/home', { reset:true }); } });
  };
  var nx = document.getElementById('qnext');
  if (nx) nx.onclick = function(){
    if (RUN.sel === null) { A.toast(t('q.pick')); return; }
    RUN.ans[RUN.ids[RUN.i]] = RUN.sel;
    if (RUN.i === RUN.ids.length - 1) { finishRun(); return; }
    RUN.i++; RUN.sel = null; A.render();
  };
  var opts = document.querySelectorAll('[data-opt]');
  for (var i = 0; i < opts.length; i++){
    (function(el){
      el.onclick = function(){
        RUN.sel = parseInt(el.getAttribute('data-opt'), 10);
        var all = document.querySelectorAll('[data-opt]');
        for (var k = 0; k < all.length; k++) all[k].classList.remove('sel');
        el.classList.add('sel');
        var b = document.getElementById('qnext');
        if (b) b.removeAttribute('disabled');
      };
    })(opts[i]);
  }
};

window.afterRenderResult = function(){
  var ag = document.getElementById('again');
  if (ag) ag.onclick = function(){
    var m = LAST ? LAST.mode : 'bank', c = LAST ? LAST.cat : A.CATS[0];
    LAST = null;
    A.go('#/quiz/' + m + (c ? '/' + c : ''));
  };
};

var prev = window.afterRender;
window.afterRender = function(name, arg){
  if (name === 'study') window.afterRenderStudy();
  if (name === 'quiz') window.afterRenderQuiz();
  if (name === 'result') window.afterRenderResult();
  if (prev) prev(name, arg);
};
})();
