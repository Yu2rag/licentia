/* Licentia - core: identity, strings, state, icons, router, shell */
(function(){
'use strict';

var NAME = 'Licentia';
var VERSION = '1.0.3';
var SUB = 'Nursing Licensure Exam Prep';
var DEV = 'Instinct build';

/* ===== strings ==================================================== */
var STR = {
ar:{
  'tab.learn':'تعلّم','tab.practice':'تمرين','tab.terms':'مصطلحات','tab.progress':'تقدّمي','tab.settings':'إعدادات',
  'hello':'أهلًا بيك','continue':'كمّل','goal.t':'هدف اليوم',
  'goal.s':'جاوب على {n} أسئلة النهارده وحافظ على سلسلتك.',
  'plan.t':'خطة اليوم','plan.s':'مراجعة ذكية من تقدمك','plan.start':'يلا نبدأ',
  'plan.r1':'كمّل من مكان ما وقفت','plan.r2':'بطاقات مستحقة للمراجعة','plan.r3':'بنك جديد من أول وجديد',
  'plan.r1e':'آخر بنك فتحته','plan.r2e':'أسئلة أخطأت فيها قبل كده','plan.r3e':'ابدأ قسم لسه ما جربتهوش',
  'tools.t':'أدوات الدراسة','tool.flash':'بطاقات','tool.wrong':'الأخطاء','tool.quick':'تمرين سريع',
  'banks.t':'البنوك','banks.s':'{n} سؤالًا · {c} أقسام',
  'level':'مستوى {n}','pts':'{a}/{b} نقطة','xp':'XP',
  'streak':'سلسلة','days':'يوم',
  'about':'عن البرنامج','start':'ابدأ الدراسة','startQuiz':'ابدأ الاختبار',
  'q.of':'سؤال {i} من {n}','q.confirm':'تأكيد','q.next':'التالي','q.finish':'إنهاء وعرض النتيجة',
  'q.quit':'إنهاء الاختبار؟','q.quitB':'إجاباتك هتتحسب في النتيجة. متأكد؟','q.quitY':'إنهاء','q.quitN':'كمّل',
  'q.pick':'اختر إجابة الأول','q.correct':'إجابة صحيحة','q.wrong':'إجابة غلط','q.answer':'الإجابة الصحيحة',
  'q.expl':'الشرح','q.noExpl':'لا يوجد شرح لهذا السؤال',
  'res.t':'النتيجة','res.of':'صح {c} من {n}','res.great':'ممتاز، كمّل كده','res.good':'نتيجة حلوة','res.mid':'قريب، محتاج مراجعة','res.low':'راجع البنك تاني',
  'res.review':'راجع الإجابات','res.again':'اختبار جديد','res.home':'الرئيسية',
  'res.xp':'+{n} XP','res.streak':'يوم متواصل {n}',
  'prac.t':'تمرين','prac.s':'اختبر نفسك أو راجع أخطاءك',
  'prac.quick':'تمرين سريع','prac.quickS':'10 أسئلة عشوائية من كل البنوك',
  'prac.wrong':'مراجعة الأخطاء','prac.wrongS':'{n} سؤال محفوظ','prac.wrongS0':'مفيش أخطاء محفوظة',
  'prac.exam':'اختبار شامل','prac.examS':'كل الـ {n} سؤال، النتيجة في الآخر',
  'prac.sect':'اختبار قسم','prac.sectN':'أقسام {n}','prac.n':'سؤال {n}','prac.uQ':'سؤال','prac.uS':'أقسام','study.why':'ليه؟','study.solved':'أسئلة محلولة','study.hint2':'كل سؤال محلول، والإجابة الصح متعلّمة، وتحت كل سؤال سبب مختصر ليه هي الصح.',
  'terms.t':'قاموس المصطلحات','terms.n':'{n} مصطلح','terms.search':'ابحث بالعربي أو بالإنجليزي',
  'terms.flash':'بطاقات المراجعة','terms.flashS':'اقلب البطاقة وافهم المصطلح',
  'terms.tap':'اضغط لمعرفة المعنى','terms.all':'كل الأقسام','terms.none':'مفيش نتائج',
  'prog.t':'تقدّمي','prog.level':'المستوى','prog.xp':'نقاط XP','prog.streak':'السلسلة','prog.quizzes':'اختبارات',
  'prog.sect':'تقدم الأقسام','prog.best':'أفضل نتيجة {p}٪','prog.notyet':'لسه ما اختبرتش',
  'prog.badges':'الأوسمة','prog.mistakes':'الأخطاء المحفوظة','prog.openMistakes':'راجع الأخطاء',
  'badge.first':'أول اختبار','badge.ten':'10 أسئلة','badge.fifty':'50 سؤال','badge.level3':'مستوى 3',
  'badge.acc80':'دقة 80%','badge.streak3':'3 أيام','badge.allbanks':'كل البنوك','badge.terms':'20 مصطلح',
  'set.t':'إعدادات','set.lang':'اللغة','set.appear':'الشكل','set.theme':'الثيم','set.accent':'لون التمييز',
  'set.auto':'تلقائي','set.night':'وضع القراءة الليلي',
  'set.reading':'القراءة','set.size':'حجم الخط',
  'set.lh':'تباعد الأسطر',
  'size.small':'صغير','size.normal':'عادي','size.large':'كبير',
  'lang.ar':'العربية','lang.en':'English',
  'set.study':'الدراسة','set.goal':'الهدف اليومي','set.timed':'ثواني السؤال الموقوت','set.off':'بدون',
  'set.about':'عن البرنامج',
  'set.clear':'مسح كل التقدم','set.clearQ':'مسح كل التقدم؟','set.clearB':'ده بيمسح النقاط والسلسلة والأخطاء وأفضل النتائج. مفيش رجوع.',
  'set.clearY':'امسح','set.done':'تم المسح','set.version':'الإصدار {v}',
  'w.kick':'NURSING LICENSURE PREP',
  'w1t':'Welcome to Licentia','w1a':'أهلًا بيك في Licentia','w1b':'تطبيق مراجعة لأسئلة امتحان ترخيص التمريض: بنوك مرتبة، اختبارات، وقاموس مصطلحات.',
  'w2t':'Learn by bank','w2a':'بنوك مرتبة','w2b':'كل مادة في بنك لوحدها، مع الإجابة الصحيحة والشرح عند توفره، وملخص سريع قبل ما تبدأ.',
  'w3t':'Practice like the exam','w3a':'اختبر نفسك','w3b':'وضع الاختبار بيخفي الإجابات، وبيحسب نتيجتك في الآخر، وبيحفظ أخطاءك للمراجعة.',
  'w4t':'A glossary that follows you','w4a':'قاموس المصطلحات','w4b':'المصطلحات اللي بتقابلك في الأسئلة، مع معناها بالعربي، وبطاقات للمراجعة السريعة.',
  'w5t':'Track every day','w5a':'تابع تقدمك','w5b':'نقاط XP، سلسلة أيام، هدف يومي، وتقدم لكل قسم. كله على جهازك.',
  'w.skip':'تخطي','w.next':'اللي بعده','w.start':'يلا نبدأ',
  'about.what':'ما هذا التطبيق','about.body':'تطبيق مراجعة لأسئلة التمريض قبل امتحان الترخيص: بنوك أسئلة لكل مادة، وضع اختبار يخفي الإجابات ويحسب نتيجتك، قاموس مصطلحات، وتتبع للتقدم على جهازك.',
  'about.nq':'أسئلة',
  'about.dev':'المطوّر',
  'common.back':'رجوع','common.cancel':'إلغاء','common.ok':'تمام','common.close':'قفل',
  'common.done':'تم','common.saved':'محفوظ','common.none':'مفيش حاجة هنا',
  'flash.t':'بطاقات المصطلحات','flash.flip':'اقلب','flash.next':'البطاقة اللي بعدها','flash.prev':'اللي قبلها',
  'empty.wrongT':'مفيش أخطاء محفوظة','empty.wrongB':'أي سؤال تغلط فيه في الاختبار هيتحفظ هنا تلقائيًا، ويتشال لما تجاوبه صح.',
  'empty.bankT':'البنك لسه فاضي'
},
en:{
  'tab.learn':'Learn','tab.practice':'Practice','tab.terms':'Terms','tab.progress':'Progress','tab.settings':'Settings',
  'hello':'Welcome back','continue':'Continue','goal.t':'Today goal',
  'goal.s':'Answer {n} questions today and keep your streak.',
  'plan.t':'Today plan','plan.s':'Smart review from your progress','plan.start':'Start now',
  'plan.r1':'Continue where you stopped','plan.r2':'Cards due for review','plan.r3':'Start a new bank',
  'plan.r1e':'Last bank you opened','plan.r2e':'Questions you answered wrong','plan.r3e':'A section you have not tried',
  'tools.t':'Study tools','tool.flash':'Flashcards','tool.wrong':'Mistakes','tool.quick':'Quick practice',
  'banks.t':'Banks','banks.s':'{n} questions · {c} sections',
  'level':'Level {n}','pts':'{a}/{b} points','xp':'XP',
  'streak':'Streak','days':'days',
  'about':'About','start':'Start studying','startQuiz':'Start test',
  'q.of':'Question {i} of {n}','q.confirm':'Confirm','q.next':'Next','q.finish':'Finish and see score',
  'q.quit':'End the test?','q.quitB':'Your answers so far will count. Are you sure?','q.quitY':'End','q.quitN':'Keep going',
  'q.pick':'Pick an answer first','q.correct':'Correct','q.wrong':'Wrong','q.answer':'Correct answer',
  'q.expl':'Explanation','q.noExpl':'No explanation for this question',
  'res.t':'Result','res.of':'{c} correct of {n}','res.great':'Excellent, keep going','res.good':'Good result','res.mid':'Close, needs review','res.low':'Review the bank again',
  'res.review':'Review answers','res.again':'New test','res.home':'Home',
  'res.xp':'+{n} XP','res.streak':'{n} day streak',
  'prac.t':'Practice','prac.s':'Test yourself or review your mistakes',
  'prac.quick':'Quick practice','prac.quickS':'10 random questions from every bank',
  'prac.wrong':'Review mistakes','prac.wrongS':'{n} saved questions','prac.wrongS0':'No saved mistakes',
  'prac.exam':'Full exam','prac.examS':'All {n} questions, score at the end',
  'prac.sect':'Section test','prac.sectN':'{n} sections','prac.n':'{n} questions','prac.uQ':'questions','prac.uS':'sections','study.why':'Why','study.solved':'Solved questions','study.hint2':'Each question is solved: the correct answer is marked, and a short line under it says why it is right.',
  'terms.t':'Terms glossary','terms.n':'{n} terms','terms.search':'Search in Arabic or English',
  'terms.flash':'Review flashcards','terms.flashS':'Flip the card and learn the term',
  'terms.tap':'Tap to see the meaning','terms.all':'All sections','terms.none':'No matches',
  'prog.t':'Progress','prog.level':'Level','prog.xp':'XP points','prog.streak':'Streak','prog.quizzes':'Tests',
  'prog.sect':'Section progress','prog.best':'Best {p}%','prog.notyet':'Not tested yet',
  'prog.badges':'Badges','prog.mistakes':'Saved mistakes','prog.openMistakes':'Review mistakes',
  'badge.first':'First test','badge.ten':'10 questions','badge.fifty':'50 questions','badge.level3':'Level 3',
  'badge.acc80':'80% accuracy','badge.streak3':'3 days','badge.allbanks':'All banks','badge.terms':'20 terms',
  'set.t':'Settings','set.lang':'Language','set.appear':'Appearance','set.theme':'Theme','set.accent':'Accent colour',
  'set.auto':'Auto','set.night':'Night reading',
  'set.reading':'Reading','set.size':'Text size',
  'set.lh':'Line spacing',
  'size.small':'Small','size.normal':'Normal','size.large':'Large',
  'lang.ar':'Arabic','lang.en':'English',
  'set.study':'Study','set.goal':'Daily goal','set.timed':'Seconds per timed question','set.off':'Off',
  'set.about':'About',
  'set.clear':'Clear all progress','set.clearQ':'Clear all progress?','set.clearB':'This removes XP, streak, mistakes and best scores. It cannot be undone.',
  'set.clearY':'Clear','set.done':'Cleared','set.version':'Version {v}',
  'w.kick':'NURSING LICENSURE PREP',
  'w1t':'Welcome to Licentia','w1a':'Welcome to Licentia','w1b':'A study app for the nursing licensure exam: organised banks, tests, and a terms glossary.',
  'w2t':'Learn by bank','w2a':'Organised banks','w2b':'Every subject is its own bank, with the correct answer marked, the explanation when available, and a quick summary before you start.',
  'w3t':'Practice like the exam','w3a':'Test yourself','w3b':'Test mode hides the answers, scores you at the end, and saves your mistakes for review.',
  'w4t':'A glossary that follows you','w4a':'Terms glossary','w4b':'The terms your questions use, with plain meanings and flashcards for a quick review.',
  'w5t':'Track every day','w5a':'Track your progress','w5b':'XP, a day streak, a daily goal, and progress per section. All on your device.',
  'w.skip':'Skip','w.next':'Next','w.start':'Get started',
  'about.what':'What this app is','about.body':'A study app for the nursing licensure exam: question banks per subject, a test mode that hides answers and scores you, a terms glossary, and progress tracking on your device.',
  'about.nq':'Questions',
  'about.dev':'Developer',
  'common.back':'Back','common.cancel':'Cancel','common.ok':'OK','common.close':'Close',
  'common.done':'Done','common.saved':'Saved','common.none':'Nothing here',
  'flash.t':'Term flashcards','flash.flip':'Flip','flash.next':'Next card','flash.prev':'Previous',
  'empty.wrongT':'No saved mistakes','empty.wrongB':'Any question you answer wrong in a test is saved here, and removed when you get it right.',
  'empty.bankT':'This bank is empty'
}};

var lang = 'ar';
function t(k, v){
  var s = (STR[lang] && STR[lang][k]) || STR.ar[k] || k;
  if (v) for (var p in v) s = s.split('{' + p + '}').join(v[p]);
  return s;
}

/* ===== data ====================================================== */
var B = window.BANK, Q = B.q, META = B.meta, C = window.CONTENT;
var byId = {}; Q.forEach(function(q){ byId[q.id] = q; });
var TOTAL = Q.length;

var CATINFO = {
  medsurg:  {ar:'صحة البالغين (باطنة وجراحة)', en:'Adult Health (Medical-Surgical)', ic:'heart'},
  maternal: {ar:'صحة الأم والمرأة', en:"Maternal & Women's Health", ic:'mother'},
  peds:     {ar:'طب الأطفال وحديثي الولادة', en:'Pediatrics & Neonatal', ic:'child'},
  fund:     {ar:'أساسيات التمريض وسلامة المريض', en:'Fundamentals & Patient Safety', ic:'shield'},
  mgmt:     {ar:'الإدارة والقيادة والأخلاقيات', en:'Management, Leadership & Ethics', ic:'clip'},
  critical: {ar:'العناية المركزة والطوارئ', en:'Critical Care & Emergency', ic:'pulse'},
  pharm:    {ar:'الأدوية وسلامة الدواء', en:'Pharmacology & Medication Safety', ic:'pill'},
  psych:    {ar:'الصحة النفسية والعقلية', en:'Psychiatric & Mental Health', ic:'brain'},
  community:{ar:'صحة المجتمع', en:'Community Health', ic:'home'}
};
var ORDER = ['medsurg','maternal','peds','fund','mgmt','critical','pharm','psych','community'];
var CATS = ORDER.filter(function(k){ return (META.categories.filter(function(c){ return c.key === k; })[0] || {count:0}).count > 0; });
var COUNT = {}; META.categories.forEach(function(c){ COUNT[c.key] = c.count; });
function catName(k){ return lang === 'ar' ? CATINFO[k].ar : CATINFO[k].en; }
function catEn(k){ return CATINFO[k].en; }
function catAr(k){ return CATINFO[k].ar; }
function catQ(cat){ return Q.filter(function(q){ return q.c === cat; }); }

var TERMS = C.terms;
var TERMBY = {}; TERMS.forEach(function(x){ TERMBY[x.en.toLowerCase()] = x; });

/* ===== state ===================================================== */
var KEY = 'licentia/state';
function storeGet(){ try { return window.AndroidStore ? window.AndroidStore.get() : localStorage.getItem(KEY); } catch(e){ return null; } }
function storeSet(v){ try { if (window.AndroidStore) window.AndroidStore.set(v); else localStorage.setItem(KEY, v); } catch(e){} }

function today(){ var d = new Date(); return d.getFullYear() + '-' + ('0'+(d.getMonth()+1)).slice(-2) + '-' + ('0'+d.getDate()).slice(-2); }
function yday(){ var d = new Date(); d.setDate(d.getDate()-1); return d.getFullYear() + '-' + ('0'+(d.getMonth()+1)).slice(-2) + '-' + ('0'+d.getDate()).slice(-2); }

function blank(){
  return {
    v:1, lang:'ar', onboarded:false,
    theme:'royal', accent:'auto', night:false, reduce:false,
    base:16, arScale:1, enScale:1, lh:1.8,
    hideAr:false, hideEn:false, termHint:true,
    goal:10, timed:0,
    seen:{}, correct:{}, wrong:{}, best:{}, pos:{}, bookmarks:{},
    xp:0, streak:0, lastDay:'', dailyDay:'', daily:0,
    quizzes:[], lastBank:'', readTerms:{}
  };
}
var S = blank();
function load(){
  var raw = storeGet();
  if (raw) { try { var o = JSON.parse(raw); for (var k in S) if (o[k] !== undefined) S[k] = o[k]; } catch(e){} }
  lang = S.lang || 'ar';
}
function save(){ storeSet(JSON.stringify(S)); }

function levelOf(xp){ return Math.floor(xp / 100) + 1; }
function levelPts(xp){ return xp % 100; }
function bumpDay(){
  var d = today();
  if (S.lastDay === d) return;
  S.streak = (S.lastDay === yday()) ? (S.streak + 1) : 1;
  S.lastDay = d;
}
function addXp(n){
  S.xp += n; bumpDay();
  if (S.dailyDay !== today()) { S.dailyDay = today(); S.daily = 0; }
  save();
}
function countObj(o){ var n = 0; for (var k in o) if (o[k]) n++; return n; }
function wrongCount(cat){
  var n = 0; for (var id in S.wrong) if (S.wrong[id] && (!cat || byId[id].c === cat)) n++;
  return n;
}
function bestOf(cat){ return S.best[cat] || 0; }

/* ===== icons ===================================================== */
var P = {
  home:'M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z',
  bolt:'M13 3 5 13h6l-1 8 8-10h-6z',
  book:'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3',
  chart:'M4 20V10M10 20V5M16 20v-7M22 20H2',
  gear:'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4 1.7 1.7 0 0 0-1.6 1z',
  shield:'M12 3 5 6v5.5c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6zM9.2 12.2l2 2 3.6-3.8',
  chevR:'M9 5l7 7-7 7',
  chevL:'M15 5l-7 7 7 7',
  chevD:'M6 9l6 6 6-6',
  close:'M6 6l12 12M18 6L6 18',
  mail:'M3 6.5h18v11H3zM3.4 7 12 13l8.6-6',
  check:'M4 12.5 9 17.5 20 6.5',
  star:'M12 3.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 10l6.1-.9z',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  cards:'M7 7h10v12H7zM5 4h10v3M9 11h6M9 15h4',
  target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  flame:'M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5.5 2.5 1.5 2.5C12 10 12 6 12 3z',
  trophy:'M8 4h8v5a4 4 0 0 1-8 0zM8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 17h4M9 21h6M12 13v4',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  play:'M8 5l11 7-11 7z',
  list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  alert:'M12 4 2 20h20zM12 10v4M12 17h.01',
  heart:'M12 20s-7-4.5-7-9.5A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.5C19 15.5 12 20 12 20z',
  mother:'M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM7 21v-4a5 5 0 0 1 10 0v4M5 10a2 2 0 1 0 0-4M3 21v-3a3 3 0 0 1 3-3',
  child:'M12 9a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 12 9zM9 21v-4l-2-3 3-2h4l3 2-2 3v4',
  clip:'M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12h6M9 16h4',
  pulse:'M2 12h4l2-6 4 12 2-6h8',
  pill:'M8 16 16 8a4 4 0 0 0-6-6L2 10a4 4 0 0 0 6 6zM6 6l6 6',
  brain:'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V16a3 3 0 0 0 4 3 3 3 0 0 0 3-2V6a2 2 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V16a3 3 0 0 1-4 3 3 3 0 0 1-3-2',
  globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9z',
  palette:'M12 21a9 9 0 1 1 9-9c0 2.5-2 3-3.5 3H16a2 2 0 0 0-1.4 3.4A2 2 0 0 1 12 21zM7.5 9h.01M11 6.5h.01M15 7.5h.01',
  type:'M4 6h16M9 6v13M15 6v13',
  moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  trash:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  arrowL:'M19 12H5M11 6l-6 6 6 6',
  arrowR:'M5 12h14M13 6l6 6-6 6',
  cards2:'M3 8h11v11H3zM6 5h11v2M7 12h4M7 15h3',
  info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01',
  book2:'M4 5.5A1.5 1.5 0 0 1 5.5 4H20v13H5.5A1.5 1.5 0 0 0 4 18.5zM8 8h8M8 12h5',
  filter:'M3 5h18l-7 8v6l-4-2v-4z'
};
function ico(n, s, w){
  var d = P[n] || P.info;
  s = s || 20; w = w || 1.9;
  return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
    'stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
}
function chev(){ return ico(document.documentElement.dir === 'rtl' ? 'chevL' : 'chevR', 18, 2); }
function backIco(){ return ico(document.documentElement.dir === 'rtl' ? 'chevR' : 'chevL', 20, 2); }

/* ===== rings ===================================================== */
function ring(pct, size, stroke, color){
  size = size || 74; stroke = stroke || 7;
  var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
  var mid = size / 2;
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
    '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="var(--raised)" stroke-width="' + stroke + '"/>' +
    '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="' + (color || 'var(--primary)') + '" stroke-width="' + stroke +
    '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 ' + mid + ' ' + mid + ')"/>' +
    '</svg>';
}

/* ===== prefs / theme ============================================= */
function applyPrefs(){
  var b = document.body;
  b.setAttribute('data-theme', S.theme || 'royal');
  if (S.accent && S.accent !== 'auto') b.setAttribute('data-accent', S.accent);
  else b.removeAttribute('data-accent');
  b.classList.toggle('night', !!S.night);
  b.classList.toggle('reduce-motion', !!S.reduce);
  b.classList.toggle('hide-ar', !!S.hideAr);
  b.classList.toggle('hide-en', !!S.hideEn);
  b.classList.toggle('no-termhint', !S.termHint);
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  var st = document.documentElement.style;
  st.setProperty('--base', (S.base || 16) + 'px');
  st.setProperty('--ar', S.arScale || 1);
  st.setProperty('--en', S.enScale || 1);
  st.setProperty('--lh', S.lh || 1.8);
  try{
    var css = getComputedStyle(b);
    var bg = css.getPropertyValue('--bg').trim();
    if (bg) st.background = bg;   /* paint the canvas too: no white gutters or load flash */
    var light = ['clinical','sand','arctic'].indexOf(S.theme) >= 0;
    if (window.AndroidStore && window.AndroidStore.status) window.AndroidStore.status(bg, light);
  }catch(e){}
}

/* ===== shell ===================================================== */
var TABS = [
  {k:'home', lb:'tab.learn', ic:'home', h:'#/home'},
  {k:'practice', lb:'tab.practice', ic:'bolt', h:'#/practice'},
  {k:'terms', lb:'tab.terms', ic:'book', h:'#/terms'},
  {k:'progress', lb:'tab.progress', ic:'chart', h:'#/progress'},
  {k:'settings', lb:'tab.settings', ic:'gear', h:'#/settings'}
];
function tabbar(active){
  var out = '<nav class="tabbar">';
  TABS.forEach(function(tb){
    out += '<button class="tab' + (tb.k === active ? ' on' : '') + '" data-tab="1" data-go="' + tb.h + '">' +
      ico(tb.ic, 22, 1.9) + '<span class="lbl">' + t(tb.lb) + '</span>' +
      (tb.k === active ? '<i class="dot"></i>' : '') + '</button>';
  });
  return out + '</nav>';
}
function header(title, back, right){
  return '<header class="hdr">' +
    (back ? '<button class="iconbtn" data-back="1">' + backIco() + '</button>' : '<span style="width:42px"></span>') +
    '<div class="ttl">' + title + '</div>' + (right || '<span style="width:42px"></span>') + '</header>';
}

/* ===== overlay: sheet, modal, toast ============================= */
function closeOverlay(){
  var o = document.getElementById('ovl');
  if (o) o.parentNode.removeChild(o);
}
function sheet(html){
  closeOverlay();
  var d = document.createElement('div');
  d.id = 'ovl';
  d.innerHTML = '<div class="backdrop" data-close="1"></div><div class="sheet"><div class="grab"></div>' + html + '</div>';
  document.body.appendChild(d);
}
function modal(o){
  closeOverlay();
  var d = document.createElement('div');
  d.id = 'ovl';
  d.innerHTML = '<div class="backdrop" data-close="1"></div><div class="modal"><h3>' + o.title + '</h3><p>' + o.body + '</p>' +
    '<div class="btn-row"><button class="btn ghost" data-close="1">' + (o.cancel || t('common.cancel')) + '</button>' +
    '<button class="btn primary" id="mok">' + (o.ok || t('common.ok')) + '</button></div></div>';
  document.body.appendChild(d);
  document.getElementById('mok').onclick = function(){ closeOverlay(); if (o.onOk) o.onOk(); };
}
var toastTimer = null;
function toast(msg){
  var el = document.getElementById('toast');
  if (el) el.parentNode.removeChild(el);
  el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 1900);
}

/* ===== navigation =============================================== */
/* NAV holds the screens under the current one, so the Android back key
   walks the app's own stack instead of leaving the app. Tab roots are
   entry points, not steps: switching tabs replaces instead of stacking. */
var NAV = [];
function curHash(){ return location.hash || '#/home'; }
function go(h, opts){
  opts = opts || {};
  if (location.hash === h){ render(); return; }
  if (opts.replace || opts.reset){
    if (opts.reset) NAV = [];
    try { history.replaceState(null, '', h); } catch(e){ location.hash = h; return; }
    render(); return;
  }
  NAV.push(curHash());
  if (window.__webGo){ window.__webGo(h); return; }
  location.hash = h;
}
function back(){
  if (window.__back()) return;
  go('#/home');
}
/* called from MainActivity.onBackPressed(); true = handled inside the app */
window.__back = function(){
  var ovl = document.getElementById('ovl');
  if (ovl){ closeOverlay(); return true; }
  if (NAV.length){
    var h = NAV.pop();
    try { history.replaceState(null, '', h); } catch(e){ location.hash = h; return true; }
    render();
    return true;
  }
  return false;
};
function parse(){
  var h = location.hash.replace(/^#\/?/, '');
  return h ? h.split('/') : ['home'];
}

/* ===== expose =================================================== */
window.APP = {
  NAME:NAME, VERSION:VERSION, SUB:SUB,
  get S(){ return S; }, save:save, t:t, lang:function(){ return lang; },
  setLang:function(l){ lang = l; S.lang = l; save(); applyPrefs(); },
  ico:ico, chev:chev, backIco:backIco, ring:ring, tabbar:tabbar, header:header,
  go:go, back:back, parse:parse, render:function(){ render(); },
  sheet:sheet, modal:modal, toast:toast, closeOverlay:closeOverlay,
  catName:catName, catEn:catEn, catAr:catAr, CATS:CATS, COUNT:COUNT, CATINFO:CATINFO,
  catQ:catQ, byId:byId, Q:Q, TOTAL:TOTAL, TERMS:TERMS, TERMBY:TERMBY, C:C,
  levelOf:levelOf, levelPts:levelPts, addXp:addXp, bumpDay:bumpDay,
  wrongCount:wrongCount, bestOf:bestOf, countObj:countObj, today:today,
  applyPrefs:applyPrefs, blank:blank,
  view:function(name, fn){ VIEWS[name] = fn; },
  boot:function(){ load(); applyPrefs(); if (!S.onboarded && parse()[0] !== 'welcome') location.hash = '#/welcome'; render(); }
};

/* ===== router =================================================== */
var VIEWS = {};
function view(name, fn){ VIEWS[name] = fn; }
function render(){
  var p = parse(), name = p[0], arg = p[1], arg2 = p[2];
  var fn = VIEWS[name] || VIEWS.home;
  var out = fn(arg, arg2);
  var root = document.getElementById('root');
  root.innerHTML = out;
  root.className = 'app';
  window.scrollTo(0, 0);
  if (typeof window.afterRender === 'function') window.afterRender(name, arg);
  applyPrefs();
}

document.addEventListener('click', function(e){
  var el = e.target.closest ? e.target.closest('[data-go],[data-back],[data-close]') : null;
  if (!el) return;
  if (el.hasAttribute('data-close')) { closeOverlay(); return; }
  if (el.hasAttribute('data-back')) { back(); return; }
  if (el.hasAttribute('data-tab')){
    var th = el.getAttribute('data-go');
    while (NAV.length && NAV[NAV.length - 1] === th) NAV.pop();
    go(th, { replace:true });
    return;
  }
  go(el.getAttribute('data-go'));
});

window.addEventListener('hashchange', render);


})();
