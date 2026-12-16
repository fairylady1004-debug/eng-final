// 쭈 영어 기말 대비 — 화면
var LS = 'jju_eng_final_v1';
var store = {};
try{ store = JSON.parse(localStorage.getItem(LS)||'{}'); }catch(e){ store={}; }
store.ans = store.ans||{}; store.ui = store.ui||{}; store.clinic = store.clinic||{}; store.log = store.log||{}; store.days = store.days||{};
function save(){ try{ localStorage.setItem(LS, JSON.stringify(store)); }catch(e){} updateStats(); }

var TYPES = [
 ['claim','주장'],['title','제목'],['topic','주제·요지'],['detail','내용 일치'],['blank','빈칸'],['vocab','어휘(낱말 쓰임)'],
 ['grammar','어법'],['order','글의 순서'],['insert','문장 삽입'],['subj','서술형'],['ox','OX'],['fill','괄호 채우기']
];
var TYPE_NAME = {}; TYPES.forEach(function(t){ TYPE_NAME[t[0]]=t[1]; });
var WEAK = ['detail','blank','vocab'];
var MUST = ['claim','title','topic'];
var SRC_IDS = ['A','B','F','W','G'];
function srcName(id){ return PASSAGES[id]? PASSAGES[id].name : LEGACY_SOURCES[id].name; }
var STEMS = {
 claim:['다음 글에서 필자가 주장하는 바로 가장 적절한 것은?','Which of the following best describes what the writer argues?'],
 title:['다음 글의 제목으로 가장 적절한 것은?','Which of the following is the best title for the passage?'],
 topic:['다음 글의 주제로 가장 적절한 것은?','What is the passage mainly about?'],
 detail:['다음 글의 내용과 일치하는 것은?','Which of the following is true according to the passage?'],
 detailNeg:['다음 글의 내용과 일치하지 않는 것은?','Which of the following is NOT true according to the passage?'],
 blank:['다음 빈칸에 들어갈 말로 가장 적절한 것은?','Which of the following best fits in the blank?'],
 blank2:['다음 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?','Which pair best fits in blanks (A) and (B)?'],
 vocab:['다음 글의 밑줄 친 부분 중, 문맥상 낱말의 쓰임이 적절하지 않은 것은?','Which of the underlined words is NOT appropriate in context?'],
 grammar:['다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?','Which of the underlined parts is grammatically incorrect?'],
 order:['주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?','Choose the most appropriate order of (A), (B), and (C) after the given text.'],
 insert:['글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?','Where would the given sentence best fit in the passage?'],
 ox:['다음 내용이 맞으면 O, 틀리면 X를 고르세요.',''],
 fill:['괄호·빈칸에 알맞은 말을 고르거나 쓰세요.','']
};

// ---------- 진행 중 표시 ----------
var busyTimer=null;
function busy(msg, sub, fn, after){
  document.getElementById('busy-msg').textContent = msg;
  document.getElementById('busy-sub').textContent = sub||'잠깐만 기다려 주세요';
  document.getElementById('busy').classList.add('show');
  setTimeout(function(){
    try{ fn(); } finally {
      document.getElementById('busy').classList.remove('show');
      if(after) toast(typeof after.msg==='function'? after.msg() : after.msg, after.warn);
    }
  }, 450);
}
function toast(msg, warn){
  var t=document.getElementById('toast'); t.textContent=msg; t.className='show'+(warn?' warn':'');
  clearTimeout(busyTimer); busyTimer=setTimeout(function(){ t.className=warn?'warn':''; }, 2600);
}

// ---------- 공통 ----------
var view = store.ui.view || 'home';
var curP = store.ui.curP || 'A';
var ptab = store.ui.ptab || 'sum';
var trMode = store.ui.trMode || 'both';
var wMine = false, wHide = false;
var quiz = store.ui.quiz || {src:['A','B','F'], types:WEAK.slice(), count:10, scope:'all', lang:'both', shuffle:true};
var qlist = store.ui.qlist || [];

function persistUI(){ store.ui = {view:view, curP:curP, ptab:ptab, trMode:trMode, quiz:quiz, qlist:qlist}; save(); }
function setNav(){ ['home','quiz','rev','note'].forEach(function(k){ document.getElementById('nav-'+k).classList.toggle('on', k===view || (k==='home' && view==='passage')); }); }
function render(){
  var m=document.getElementById('main');
  if(view==='home') m.innerHTML = homeHTML();
  else if(view==='passage') m.innerHTML = passageHTML();
  else if(view==='rev') m.innerHTML = revHTML();
  else if(view==='note') m.innerHTML = noteHTML();
  else if(view==='mock') m.innerHTML = mockHTML();
  else if(view==='cram') m.innerHTML = cramHTML();
  else m.innerHTML = quizHTML();
  setNav(); persistUI();
}
function go(v){
  var msg={home:'📚 지문 목록 여는 중…',quiz:'✍️ 문제 풀기 여는 중…',rev:'🔁 오늘의 오답 점검 준비 중…',note:'📒 오답 정리 모으는 중…'}[v];
  busy(msg,'', function(){ view=v; render(); window.scrollTo(0,0); });
}
function openPassage(id, tab){
  busy('📖 지문 정리 여는 중…', srcName(id), function(){ view='passage'; curP=id; ptab=tab||'sum'; render(); window.scrollTo(0,0); });
}
function setPtab(t){
  var names={sum:'📌 핵심 정리',tr:'📖 직역·의역',words:'📒 단어·숙어'};
  busy(names[t]+' 여는 중…','', function(){ ptab=t; render(); window.scrollTo(0, document.getElementById('ptabs').offsetTop-70); });
}

// ---------- 홈 ----------
function countQ(p){ return QUESTIONS.filter(function(q){return q.p===p;}).length; }
function homeHTML(){
  var h=cramCardHTML()+mockCardHTML()+planHTML();
  h+='<div class="notice">✅ <b>시험 범위 자료 모두 반영 완료</b> — Why Do We Work? A·B(원문+선생님 정리본), Food(쭈 필기), 월플라워 학습지 1~5(학습지 5는 "Those things felt so magical, finite, and real."까지), 문법(가정법·분사구문).</div>';
  ['A','B','F','W'].forEach(function(id){
    var P=PASSAGES[id], ns=0, nw=0;
    P.secs.forEach(function(s){ s.ps.forEach(function(p){ ns+=p.s.length; nw+=p.ex.length; }); });
    h+='<div class="card pcard"><h2>'+P.name+'</h2><div class="muted">'+P.tag+'</div>'
     +'<div class="claim">🎯 <b>주장:</b> '+P.claimK+'</div>'
     +'<div class="muted" style="margin-bottom:8px">소제목 '+P.secs.length+'개 · 문장 '+ns+'개 · 단어·숙어 '+nw+'개 · 문제 '+countQ(id)+'개</div>'
     +'<div class="row"><button class="btn" onclick="openPassage(\''+id+'\',\'sum\')">📌 핵심 정리</button>'
     +'<button class="btn ghost" onclick="openPassage(\''+id+'\',\'tr\')">📖 직역·의역</button>'
     +'<button class="btn ghost" onclick="openPassage(\''+id+'\',\'words\')">📒 단어·숙어</button>'
     +'<button class="btn ghost" onclick="quizFor(\''+id+'\')">✍️ 문제 풀기</button></div></div>';
  });
  ['G'].forEach(function(id){
    var L=LEGACY_SOURCES[id];
    h+='<div class="card"><h2>'+L.name+' <span class="badge old">피클 기존</span></h2><div class="muted">'+L.tag+' · 문제 '+countQ(id)+'개</div>';
    if(id==='G'){
      h+='<div class="lbl" style="margin:10px 0 6px">🚨 헷갈림 TOP 5 (눌러서 암기 체크)</div>';
      CLINIC_ITEMS.forEach(function(t,i){ var d=store.clinic[i]; h+='<div class="check'+(d?' done':'')+'" onclick="toggleClinic('+i+')"><span>'+(d?'✅':'⬜')+'</span><span>'+t+'</span></div>'; });
    }
    h+='<div class="row" style="margin-top:8px"><button class="btn ghost" onclick="quizFor(\''+id+'\')">✍️ 문제 풀기</button></div></div>';
  });
  return h;
}
function toggleClinic(i){ store.clinic[i]=!store.clinic[i]; save(); render(); }

// ---------- 지문 화면 ----------
function exParts(x){ var mine = x[0]==='@'; var s = mine? x.slice(1) : x; var i=s.indexOf('|'); return {mine:mine, w:s.slice(0,i), m:s.slice(i+1)}; }
function highlightMine(text, exs){
  var hits=[];
  exs.forEach(function(x){ var e=exParts(x); if(!e.mine) return; var key=e.w.replace(/[~…]/g,'').trim(); if(key.length<3) return;
    var i=text.toLowerCase().indexOf(key.toLowerCase()); if(i>=0) hits.push([i,i+key.length]); });
  hits.sort(function(a,b){return a[0]-b[0];});
  var out='', last=0;
  hits.forEach(function(h){ if(h[0]<last) return; out+=escHTML(text.slice(last,h[0]))+'<mark class="mine">'+escHTML(text.slice(h[0],h[1]))+'</mark>'; last=h[1]; });
  return out+escHTML(text.slice(last));
}
function passageHTML(){
  var P=PASSAGES[curP];
  var h='<div class="row" style="margin-bottom:8px"><button class="btn ghost" onclick="go(\'home\')">← 지문 목록</button>'
   +'<button class="btn" onclick="quizFor(\''+curP+'\')">✍️ 이 지문 문제 풀기</button></div>';
  h+='<div class="card"><div class="badge">'+P.tag+'</div><h2 style="margin-top:6px">'+P.title+'</h2><div class="muted"><i>'+P.sub+'</i></div>'
   +'<div class="sub-tabs" id="ptabs">'
   +['sum','tr','words'].map(function(t){ var n={sum:'📌 핵심 정리',tr:'📖 직역·의역',words:'📒 단어·숙어'}[t]; return '<button class="'+(ptab===t?'on':'')+'" onclick="setPtab(\''+t+'\')">'+n+'</button>'; }).join('')
   +'</div></div>';
  if(ptab==='sum') h+=sumHTML(P); else if(ptab==='tr') h+=trHTML(P); else h+=wordsHTML(P);
  h+='<div class="row"><button class="btn big" onclick="quizFor(\''+curP+'\')">✍️ 이 지문 문제 풀러 가기</button></div>';
  return h;
}
function teacherHTML(T){
  return '<div class="card" style="border:2px solid #f59e0b"><h3>👩‍🏫 선생님 정리본 (클래스룸) — 시험 직전 꼭 보기</h3>'
   +'<div style="font-weight:800;margin:4px 0 8px">Main Topic: <i>'+T.topic+'</i></div>'
   +'<ol class="flow" style="margin:0;padding-left:20px">'+T.flow.map(function(f){return '<li><b>'+f[0]+'</b> — '+f[1]+'</li>';}).join('')+'</ol>'
   +'<div class="claimbox" style="margin-top:10px"><div style="font-size:12.5px;font-weight:800">📌 Main idea</div><div class="e">'+T.idea+'</div></div></div>';
}
function sumHTML(P){
  var h='<div class="claimbox"><div style="font-size:12.5px;font-weight:800;margin-bottom:4px">🎯 이 글이 주장하는 바 (한 문장)</div><div class="k">'+P.claimK+'</div><div class="e">'+P.claimE+'</div></div>';
  if(P.teacher) h+=teacherHTML(P.teacher);
  if(P.pre) h+=P.pre;
  h+='<div class="card"><h3>🧭 글 흐름 한눈에 (소제목별)</h3><ol class="flow" style="margin:0;padding-left:20px">'
   +P.secs.map(function(s){ return '<li><b>'+s.t+'</b> <span class="muted">('+s.tk+')</span><br>'+s.sk+'</li>'; }).join('')+'</ol>'
   +'<div class="muted" style="margin-top:8px">✍️ 노란 형광 = 쭈 필기에 있던 표현 · ➕ = 시험 대비 보충</div></div>';
  P.secs.forEach(function(s,si){
    h+='<div class="sec-h"><div class="n">'+(si+1)+'단락</div><div class="t">'+s.t+'</div><div class="tk">'+s.tk+'</div><div class="sk">💡 '+s.sk+'</div></div>';
    s.ps.forEach(function(p,pi){
      var text=p.s.map(function(x){return x[0];}).join(s.dialog?'\n':' ');
      h+='<div class="para"><div class="ph">'+(si+1)+'단락 · '+(pi+1)+'문단</div><div class="en">'+highlightMine(text,p.ex).replace(/\n/g,'<br>')+'</div><div class="boxes">'
       +'<div class="bx sum"><span class="lb">📝 내용</span>'+escHTML(p.sum)+'</div>';
      if(p.ex.length) h+='<div class="bx ex"><span class="lb">🔤 표현</span><ul>'+p.ex.map(function(x){ var e=exParts(x); return '<li>'+(e.mine?'<span class="my">✍️</span> ':'<span class="my">➕</span> ')+'<b>'+escHTML(e.w)+'</b> : '+escHTML(e.m)+'</li>'; }).join('')+'</ul></div>';
      if(p.gr.length) h+='<div class="bx gr"><span class="lb">📐 문법·구문</span><ul>'+p.gr.map(function(g){ var mine=g[0]==='@'; return '<li>'+(mine?'<span class="my">✍️</span> ':'')+escHTML(mine?g.slice(1):g)+'</li>'; }).join('')+'</ul></div>';
      h+='</div></div>';
    });
  });
  return h;
}
function setTr(m){ trMode=m; render(); toast(m==='hide'?'🙈 해석을 가렸어요 — 해석 칸을 누르면 보여요':'✅ 보기 방식을 바꿨어요'); }
function revealTr(el){ el.classList.remove('hid'); }
function trHTML(P){
  var modes=[['both','직역+의역'],['lit','직역만'],['free','의역만'],['hide','해석 가리기(셀프 테스트)']];
  var h='<div class="card"><div class="lbl">보기 방식</div><div class="chips">'+modes.map(function(m){ return '<button class="chip'+(trMode===m[0]?' on':'')+'" onclick="setTr(\''+m[0]+'\')">'+m[1]+'</button>'; }).join('')+'</div>'
   +'<div class="muted">문장마다 위치(단락·문단·문장 번호)가 붙어 있어요. 직역 = 문장 구조 그대로, 의역 = 자연스러운 우리말. 둘이 같은 짧은 문장은 한 줄로만 보여요.</div></div>';
  P.secs.forEach(function(s,si){
    h+='<div class="sec-h"><div class="n">'+(si+1)+'단락</div><div class="t">'+s.t+'</div><div class="tk">'+s.tk+'</div></div>';
    s.ps.forEach(function(p,pi){
      h+='<div class="p-label">▸ '+(si+1)+'단락 '+(pi+1)+'문단</div>';
      p.s.forEach(function(x,k){
        var hid = trMode==='hide'? ' hid" onclick="revealTr(this)' : '';
        h+='<div class="sent" id="s-'+curP+'-'+(si+1)+'-'+(pi+1)+'-'+(k+1)+'"><div class="loc">'+(si+1)+'단락 · '+(pi+1)+'문단 · '+(k+1)+'번째 문장</div><div class="en">'+escHTML(x[0])+'</div>';
        if(!x[2]){ h+='<div class="tr lit'+hid+'"><span class="tg">해석</span>'+escHTML(x[1])+'</div>'; }
        else {
          if(trMode!=='free') h+='<div class="tr lit'+hid+'"><span class="tg">직역</span>'+escHTML(x[1])+'</div>';
          if(trMode!=='lit') h+='<div class="tr free'+hid+'"><span class="tg">의역</span>'+escHTML(x[2])+'</div>';
        }
        h+='</div>';
      });
    });
  });
  return h;
}
function setW(k){ if(k==='mine') wMine=!wMine; else wHide=!wHide; render(); toast(k==='mine'?(wMine?'✍️ 내 필기 표현만 보여요':'📒 전체 표현을 보여요'):(wHide?'🙈 뜻을 가렸어요 — 칸을 누르면 보여요':'👀 뜻을 다시 보여요')); }
function wordsHTML(P){
  var h='<div class="card"><div class="chips"><button class="chip'+(wMine?' on':'')+'" onclick="setW(\'mine\')">✍️ 내 필기만</button><button class="chip'+(wHide?' on':'')+'" onclick="setW(\'hide\')">🙈 뜻 가리기</button></div>';
  h+='<table class="w"><tr><th style="width:38%">표현</th><th>뜻</th><th style="width:70px">위치</th></tr>';
  P.secs.forEach(function(s,si){ s.ps.forEach(function(p,pi){ p.ex.forEach(function(x){ var e=exParts(x); if(wMine && !e.mine) return;
    h+='<tr><td>'+(e.mine?'✍️ ':'')+'<b>'+escHTML(e.w)+'</b></td><td class="m'+(wHide?' hid':'')+'" onclick="this.classList.remove(\'hid\')">'+escHTML(e.m)+'</td><td class="muted">'+(si+1)+'-'+(pi+1)+'</td></tr>'; }); }); });
  h+='</table><div class="muted" style="margin-top:8px">위치 2-3 = 2단락 3문단</div></div>';
  return h;
}

// ---------- 날짜·시험 계획 ----------
var EXAM_DAY = '2026-12-17';
var PLAN_DAYS = ['2026-12-12','2026-12-13','2026-12-14','2026-12-15','2026-12-16'];
var WD = ['일','월','화','수','목','금','토'];
function pad(n){ return (n<10?'0':'')+n; }
function today(){ var d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function dayDiff(a,b){ return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000); }
function mdw(d){ var x=new Date(d+'T00:00:00'); return (x.getMonth()+1)+'/'+x.getDate()+'('+WD[x.getDay()]+')'; }
function dayRec(d){ d=d||today(); return store.days[d]||(store.days[d]={solved:0,ok:0}); }

// ---------- 유형별 요령 ----------
var TIPS = {
 claim:'주장 = 필자가 "~해야 한다"고 말하는 결론이에요. 예시·통계는 근거일 뿐 주장이 아니에요. 마지막 단락(결론)을 먼저 보세요.',
 title:'제목은 글 전체를 덮는 말이에요. 한 예시만 다루는 너무 좁은 것, 너무 넓은 것, 글과 반대인 것부터 지워요.',
 topic:'주제는 "무엇에 관한 글인가"예요. 글에서 반복되는 핵심어(meaning, pointless jobs, values…)를 찾아요.',
 detail:'선택지 핵심어에 밑줄 → 지문에서 같은 단어를 찾아 하나씩 O/X 표시! always, only, never, most 같은 말은 함정일 때가 많아요.',
 blank:'빈칸 앞뒤에 같은 뜻을 다른 말로 한 단서(재진술)나 But, not A but B 같은 대조가 있어요. 정답을 넣고 문장 전체를 해석해 보세요.',
 vocab:'밑줄 단어마다 "반대말을 넣으면?" 하고 생각해 보세요. 앞뒤 흐름(긍정/부정)과 방향이 반대인 단어가 정답이에요.',
 grammar:'① 주어-동사 수 일치 ② 사역동사+동사원형 ③ 콤마 뒤 that 금지 ④ 병렬 구조 ⑤ 분사 능동/수동 — 순서대로 체크!',
 order:'(A)(B)(C) 첫 문장의 대명사·연결어(This, These, But, Then, Meanwhile)가 무엇을 가리키는지부터 찾아요.',
 insert:'주어진 문장의 지시어(that, this)·연결어를 보고, 그것이 가리키는 내용 바로 뒤에 넣어요. 넣은 다음 문장과도 이어지는지 확인!',
 subj:'모범 답안의 채점 포인트(핵심 단어·구문)가 내 답에 다 들어갔는지 하나씩 체크해요.',
 ox:'대괄호 [ ] 부분의 문법 규칙을 소리 내어 말해 보세요.',
 fill:'철자 하나까지 정확하게! 숙어는 통째로 외워요.'
};

// ---------- 기록 ----------
function hashStr(s){ var h=0; for(var i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))|0; } return Math.abs(h); }
function permFor(q, n, salt){
  var arr=[]; for(var i=0;i<n;i++) arr.push(i);
  if(q.legacy || ['claim','title','topic','detail','blank'].indexOf(q.type)<0) return arr;
  var seed=hashStr(q.id)+7+(salt||0)*101;
  for(var j=n-1;j>0;j--){ seed=(seed*1103515245+12345)&0x7fffffff; var k=seed%(j+1); var t=arr[j]; arr[j]=arr[k]; arr[k]=t; }
  return arr;
}
function isGraded(q,s){ if(!s) return false; return q.type==='subj'? (s.st==='ok'||s.st==='bad') : s.ok!==undefined; }
function isOk(q,s){ return q.type==='subj'? s.st==='ok' : !!s.ok; }
function isDone(q){ return isGraded(q, store.ans[q.id]); }
function isWrong(q){ var s=store.ans[q.id]; return isGraded(q,s) && !isOk(q,s); }
function inNote(q){ var L=store.log[q.id]; return !!(L && L.w>0 && !L.grad); }
function noteCount(){ return QUESTIONS.filter(inNote).length; }
function record(q, ok, pick){
  var L=store.log[q.id]||(store.log[q.id]={w:0,r:0,days:[]});
  var D=dayRec(); D.solved++;
  if(ok){ L.r++; D.ok++; }
  else {
    L.w++; L.lw=today(); L.pick=pick; L.days=[]; L.grad=false;
    if(store.rev && store.rev.day===today()){ var i=store.rev.passed.indexOf(q.id); if(i>=0) store.rev.passed.splice(i,1); }
  }
}
function typeStats(){
  var T={};
  QUESTIONS.forEach(function(q){ var L=store.log[q.id]; if(!L) return; var t=T[q.type]||(T[q.type]={att:0,w:0}); t.att+=L.w+L.r; t.w+=L.w; });
  return T;
}
function weakTypes(){
  var T=typeStats();
  return Object.keys(T).filter(function(t){ return T[t].att>=2 && T[t].w/T[t].att>0.2; })
    .sort(function(a,b){ return (T[b].w/T[b].att)-(T[a].w/T[a].att); }).slice(0,3);
}

// ---------- 문제 세트 ----------
function matches(q, src, types, scope){
  if(src.indexOf(q.p)<0 || types.indexOf(q.type)<0) return false;
  if(scope==='new' && store.log[q.id]) return false;
  if(scope==='wrong' && !inNote(q)) return false;
  return true;
}
function quizFor(id){
  quiz.src=[id]; quiz.types=TYPES.map(function(t){return t[0];}); quiz.scope='all'; quiz.count=0;
  busy('✍️ '+srcName(id)+' 문제 모으는 중…','', function(){ buildList(); view='quiz'; render(); scrollToSet(); }, {msg:function(){return '✅ '+qlist.length+'문제 준비 완료! 아래로 풀어 보세요';}});
}
function practiceType(t){
  quiz.src=SRC_IDS.slice(); quiz.types=[t]; quiz.scope='all'; quiz.count=10; quiz.shuffle=true;
  busy('✍️ '+TYPE_NAME[t]+' 문제 모으는 중…','', function(){ buildList(); view='quiz'; render(); scrollToSet(); }, {msg:function(){return '✅ '+TYPE_NAME[t]+' '+qlist.length+'문제 준비 완료!';}});
}
function toggleArr(arr,v){ var i=arr.indexOf(v); if(i>=0) arr.splice(i,1); else arr.push(v); }
function qset(k,v){
  if(k==='src'){ if(v==='ALL') quiz.src = quiz.src.length===SRC_IDS.length? [] : SRC_IDS.slice(); else toggleArr(quiz.src,v); }
  else if(k==='type'){ toggleArr(quiz.types,v); }
  else if(k==='preset'){
    quiz.types = v==='weak'? WEAK.slice() : v==='must'? MUST.slice() : v==='mine'? weakTypes() : TYPES.map(function(t){return t[0];});
    toast(v==='weak'?'🔥 약한 유형(내용 일치·빈칸·어휘)을 골랐어요':v==='must'?'📌 시험 필수(주장·제목·주제)를 골랐어요':v==='mine'?'😣 내가 자주 틀리는 유형을 골랐어요':'전체 유형을 골랐어요');
  }
  else quiz[k]=v;
  render();
}
function buildList(){
  var pool = QUESTIONS.filter(function(q){ return matches(q, quiz.src, quiz.types, quiz.scope); });
  if(quiz.shuffle){ for(var i=pool.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=pool[i]; pool[i]=pool[j]; pool[j]=t; } }
  else { var order=TYPES.map(function(t){return t[0];}); pool.sort(function(a,b){ return SRC_IDS.indexOf(a.p)-SRC_IDS.indexOf(b.p) || order.indexOf(a.type)-order.indexOf(b.type); }); }
  if(quiz.count) pool=pool.slice(0,quiz.count);
  qlist = pool.map(function(q){return q.id;});
}
function makeSet(){
  var n = QUESTIONS.filter(function(q){ return matches(q, quiz.src, quiz.types, quiz.scope); }).length;
  if(!quiz.src.length){ toast('⚠️ 지문을 하나 이상 골라 주세요', true); return; }
  if(!quiz.types.length){ toast('⚠️ 유형을 하나 이상 골라 주세요', true); return; }
  if(!n){ toast('⚠️ 조건에 맞는 문제가 없어요. 범위·유형을 바꿔 보세요', true); return; }
  busy('✍️ 문제 만드는 중…', '고른 조건에 맞는 문제를 모으고 있어요', function(){ buildList(); render(); scrollToSet(); }, {msg:function(){return '✅ '+qlist.length+'문제 준비 완료! 아래로 풀어 보세요';}});
}
function scrollToSet(){ var el=document.getElementById('set-start'); if(el) window.scrollTo(0, el.offsetTop-64); }
function quizHTML(){
  var all=TYPES.map(function(t){return t[0];});
  var h='<div class="card"><h2>✍️ 문제 세트 만들기</h2>';
  h+='<div class="lbl">① 지문</div><div class="chips"><button class="chip'+(quiz.src.length===SRC_IDS.length?' on':'')+'" onclick="qset(\'src\',\'ALL\')">전체</button>'
   +SRC_IDS.map(function(id){ return '<button class="chip'+(quiz.src.indexOf(id)>=0?' on':'')+'" onclick="qset(\'src\',\''+id+'\')">'+srcName(id)+' <small>'+countQ(id)+'</small></button>'; }).join('')+'</div>';
  var mine=weakTypes();
  h+='<div class="lbl">② 유형</div><div class="chips">'
   +'<button class="chip weak'+(sameSet(quiz.types,WEAK)?' on':'')+'" onclick="qset(\'preset\',\'weak\')">🔥 약한 유형 집중</button>'
   +(mine.length?'<button class="chip weak'+(sameSet(quiz.types,mine)?' on':'')+'" onclick="qset(\'preset\',\'mine\')">😣 내가 자주 틀리는 유형 <small>'+mine.map(function(t){return TYPE_NAME[t];}).join('·')+'</small></button>':'')
   +'<button class="chip'+(sameSet(quiz.types,MUST)?' on':'')+'" onclick="qset(\'preset\',\'must\')">📌 시험 필수(주장·제목·주제)</button>'
   +'<button class="chip'+(quiz.types.length===all.length?' on':'')+'" onclick="qset(\'preset\',\'all\')">전체 유형</button></div><div class="chips">'
   +TYPES.map(function(t){ var c=QUESTIONS.filter(function(q){ return q.type===t[0] && quiz.src.indexOf(q.p)>=0; }).length; return '<button class="chip'+(quiz.types.indexOf(t[0])>=0?' on':'')+'" onclick="qset(\'type\',\''+t[0]+'\')">'+t[1]+' <small>'+c+'</small></button>'; }).join('')+'</div>';
  h+='<div class="lbl">③ 문제 수 · 범위</div><div class="chips">'
   +[[10,'10문제'],[20,'20문제'],[30,'30문제'],[0,'전부']].map(function(c){ return '<button class="chip'+(quiz.count===c[0]?' on':'')+'" onclick="qset(\'count\','+c[0]+')">'+c[1]+'</button>'; }).join('')
   +'<span style="width:10px"></span>'
   +[['all','전체'],['new','안 푼 문제만'],['wrong','오답노트 문제만']].map(function(c){ return '<button class="chip'+(quiz.scope===c[0]?' on':'')+'" onclick="qset(\'scope\',\''+c[0]+'\')">'+c[1]+'</button>'; }).join('')
   +'<button class="chip'+(quiz.shuffle?' on':'')+'" onclick="qset(\'shuffle\','+(!quiz.shuffle)+')">🔀 섞기</button></div>';
  h+='<div class="lbl">④ 질문 언어</div><div class="chips">'
   +[['both','한국어+English'],['ko','한국어'],['en','English']].map(function(c){ return '<button class="chip'+(quiz.lang===c[0]?' on':'')+'" onclick="setLang(\''+c[0]+'\')">'+c[1]+'</button>'; }).join('')+'</div>';
  var n=QUESTIONS.filter(function(q){ return matches(q, quiz.src, quiz.types, quiz.scope); }).length;
  h+='<div class="muted" style="margin:6px 0 10px">조건에 맞는 문제: <b>'+n+'개</b>'+(quiz.count&&n>quiz.count?' 중 '+quiz.count+'개를 뽑아요':'')+'</div>';
  h+='<button class="btn big" onclick="makeSet()">🚀 문제 만들기</button></div>';
  var list = qlist.map(findQ).filter(Boolean);
  h+='<div id="set-start"></div>';
  if(list.length){
    h+='<div class="setbar" id="setbar">'+setbarHTML(list)+'</div>';
    list.forEach(function(q,i){ h+=qHTML(q,i+1,'quiz'); });
  } else {
    h+='<div class="card muted" style="text-align:center">위에서 조건을 고르고 <b>🚀 문제 만들기</b>를 누르면 여기에 문제가 나와요.</div>';
  }
  return h;
}
function sameSet(a,b){ return a.length===b.length && a.every(function(x){return b.indexOf(x)>=0;}); }
function setLang(l){ quiz.lang=l; render(); toast(l==='en'?'🇺🇸 질문을 영어로 보여요':l==='ko'?'🇰🇷 질문을 한국어로 보여요':'질문을 한국어+영어로 보여요'); }
function setbarHTML(list){
  var ok=0,bad=0; list.forEach(function(q){ if(!isDone(q)) return; if(isWrong(q)) bad++; else ok++; });
  return '<span>이번 세트 '+list.length+'문제 · ⭕ '+ok+' · ❌ '+bad+' · 남음 '+(list.length-ok-bad)+'</span><button class="btn ghost" style="padding:6px 10px" onclick="window.scrollTo(0,0)">▲ 조건</button>';
}
function stemKey(q){ var key=q.type; if(q.type==='detail' && q.neg) key='detailNeg'; if(q.type==='blank' && Array.isArray(q.blank)) key='blank2'; return key; }
function stemHTML(q){
  var key=stemKey(q);
  var k=q.k || (STEMS[key]||[''])[0], e=q.e || (q.legacy? '' : (STEMS[key]||['',''])[1]);
  var h='';
  if(quiz.lang!=='en' || !e) h+='<div class="stem">'+k+'</div>';
  if(e && quiz.lang!=='ko') h+='<div class="'+(quiz.lang==='en'?'stem':'stem-e')+'">'+escHTML(e)+'</div>';
  if(q.q) h+='<div class="stem" style="margin-top:4px">'+escHTML(q.q)+'</div>';
  return h;
}
function srcLabel(q){ return q.src? q.src.map(refLabel).join(', ') : ''; }
function stripTags(s){ return String(s).replace(/<[^>]+>/g,''); }
function optLabel(q,oi,perm){ var l=stripTags(optionList(q)[oi]); return /^[①-⑧]/.test(l)? l : CIRC[perm.indexOf(oi)]+' '+l; }

// 문제 카드 (mode: 'quiz' = 문제 풀기, 'rev' = 오답 점검)
function curState(mode,q){
  if(mode==='quiz') return store.ans[q.id];
  var R=store.rev; return (R && R.cur && R.cur.id===q.id)? R.cur.st : null;
}
function qSalt(mode,q){
  if(mode!=='rev') return 0;
  var R=store.rev; if(R.cur && R.cur.id===q.id && R.cur.salt!=null) return R.cur.salt;
  return (R.tries[q.id]||0)+1;
}
function qHTML(q,n,mode){
  var s=curState(mode,q), graded=isGraded(q,s), ok=graded && isOk(q,s);
  var L=store.log[q.id], salt=qSalt(mode,q), M="'"+mode+"'";
  var h='<div class="q'+(graded?(ok?' done-ok':' done-bad'):'')+'" id="'+mode+'_'+q.id+'">';
  h+='<div class="qn">'+(n?n+'번 · ':'')+'<span class="badge">'+TYPE_NAME[q.type]+'</span><span class="badge gray">'+srcName(q.p)+'</span>'+(q.legacy?'<span class="badge old">피클 기존</span>':'')
   +(L && L.w>=2 && !L.grad? '<span class="badge red">😣 '+L.w+'번 틀림</span>':'')+'</div>';
  h+=stemHTML(q);
  if(q.type==='insert'){
    var ins=buildInsert(q);
    h+='<div class="given"><b>주어진 문장</b><br>'+escHTML(ins.given)+'</div><div class="passage"><div class="src">📄 '+srcName(q.p)+' · '+srcLabel(q)+'</div>'+ins.html+'</div>';
  } else if(q.type==='order'){
    var o=buildOrder(q);
    h+='<div class="given">'+escHTML(o.given)+'</div><div class="passage">'+o.parts.map(function(t,i){ return '<p><b>'+LBL[i]+'</b> '+escHTML(t)+'</p>'; }).join('')+'</div>';
  } else if(q.src){
    h+='<div class="passage"><div class="src">📄 '+srcName(q.p)+' · '+srcLabel(q)+'</div>'+buildExcerpt(q).html+'</div>';
  } else if(q.ph){
    h+='<div class="passage">'+q.ph+'</div>';
  }
  var perm=null;
  if(q.type==='subj'){
    var v=s&&s.text||'';
    h+='<textarea id="ta_'+q.id+'" placeholder="여기에 답을 직접 써 본 뒤 모범 답안을 확인하세요"'+(graded?' readonly':'')+'>'+escHTML(v)+'</textarea>';
    if(!s) h+='<div class="row" style="margin-top:8px"><button class="btn" onclick="showSubj('+M+',\''+q.id+'\')">모범 답안 보기</button></div>';
    if(s && !graded){
      h+='<div class="exp info"><b>[모범 답안]</b> '+q.ans+'<br><b>[채점 포인트]</b> '+escHTML(q.point||'')+'</div>'
       +'<div class="row" style="margin-top:8px"><span class="muted">내 답을 비교해서 채점해요 →</span><button class="btn ok2" onclick="markSubj('+M+',\''+q.id+'\',\'ok\')">⭕ 맞았어요</button><button class="btn redo" onclick="markSubj('+M+',\''+q.id+'\',\'bad\')">❌ 틀렸어요</button></div>';
    }
  } else if(q.type==='ox'){
    h+='<div class="oxrow">'+['O','X'].map(function(v){ var cls = graded? (v===q.a?' ok':(s.v===v?' bad':'')) : ''; return '<button class="opt'+cls+'" onclick="ans('+M+',\''+q.id+'\',\'ox\',\''+v+'\')">'+v+'</button>'; }).join('')+'</div>';
  } else if(q.type==='fill' && !q.opts){
    h+='<div class="row" style="flex-wrap:nowrap"><input class="t" id="in_'+q.id+'" value="'+escHTML(s&&s.v||'')+'" placeholder="정답 입력 (예: word1 word2)"'+(graded?' readonly':'')+' onkeydown="if(event.key===\'Enter\')ans('+M+',\''+q.id+'\',\'fill\')"><button class="btn" onclick="ans('+M+',\''+q.id+'\',\'fill\')">확인</button></div>';
  } else if(q.type==='fill'){
    h+='<div class="row">'+q.opts.map(function(o,i){ var cls = graded? (o===q.a?' ok':(s.v===o?' bad':'')) : ''; return '<button class="opt'+cls+'" style="width:auto" onclick="ans('+M+',\''+q.id+'\',\'fopt\','+i+')">'+escHTML(o)+'</button>'; }).join('')+'</div>';
  } else {
    var opts=optionList(q), an=answerIndex(q); perm=permFor(q,opts.length,salt);
    perm.forEach(function(oi,pos){
      var label=opts[oi]; var hasNum=/^[①-⑧]/.test(stripTags(label));
      var cls=''; if(graded){ if(oi===an) cls=' ok'; else if(oi===s.pick) cls=' bad'; }
      h+='<button class="opt'+cls+'" onclick="ans('+M+',\''+q.id+'\',\'mcq\','+oi+')">'+(hasNum?'':CIRC[pos]+' ')+(q.legacy?label:escHTML(label))+'</button>';
    });
  }
  if(graded) h+=explainHTML(q,s,ok,perm);
  if(graded && mode==='quiz') h+='<div class="row" style="margin-top:8px"><button class="btn ghost" style="padding:6px 10px;font-size:13px" onclick="retry(\''+q.id+'\')">↺ 다시 풀기</button>'+(q.src&&PASSAGES[q.p]?'<button class="btn ghost" style="padding:6px 10px;font-size:13px" onclick="openPassage(\''+q.p+'\',\'tr\')">📖 이 지문 해석 전체 보기</button>':'')+'</div>';
  h+='</div>';
  return h;
}

// ---------- 왜 틀렸을까 ----------
function myLabel(q,s,perm){ if(q.type==='ox'||q.type==='fill') return escHTML(s.v); return escHTML(optLabel(q,s.pick,perm)); }
function ansLabel(q,perm){ if(q.type==='ox') return q.a; if(q.type==='fill') return escHTML(q.opts? q.a : q.ans[0]); return escHTML(optLabel(q,answerIndex(q),perm)); }
function reasonHTML(q,s){
  var t=q.type;
  if((t==='vocab'||t==='grammar') && !q.legacy){
    var i=s.pick, w=q.wrong, what=t==='vocab'?'문맥상':'어법상';
    return '고른 <b>'+CIRC[i]+' '+escHTML(q.marks[i])+'</b>은(는) '+what+' 맞게 쓰인 표현이에요. 잘못된 곳은 <b>'+CIRC[w]+' '+escHTML(q.as)+'</b> → 원래 <b>'+escHTML(q.marks[w])+'</b>예요. 아래 근거 문장에 원래 표현을 노랗게 표시했어요.';
  }
  if(t==='detail' && q.neg) return '고른 선택지는 지문 내용과 <b>일치하는</b> 문장이에요. 이 문제는 <b>일치하지 않는 것(NOT true)</b>을 찾는 문제예요! 문제를 읽을 때 "않는 / NOT"에 동그라미를 쳐 두면 이 실수를 막을 수 있어요.';
  if(t==='detail') return '고른 선택지는 지문과 내용이 다르거나 지문에 없는 내용이에요. 아래 지문 해석에서 선택지 핵심어가 나온 문장을 찾아 한 단어씩 비교해 보세요.';
  if(t==='blank'){ var p=optionList(q)[s.pick]; return '<b>'+escHTML(p)+'</b>을(를) 넣으면 앞뒤 흐름이 맞지 않아요. 아래 근거 문장에 정답을 넣은 원래 문장과 해석이 있어요. 빈칸 주변의 단서(재진술·대조)를 찾아 보세요.'; }
  if(t==='claim') return '고른 답은 글의 세부 내용·예시이거나, 글과 반대 방향의 말이에요. 필자의 주장은 결론 부분의 "should / must / the better question is…" 같은 문장에 있어요.';
  if(t==='title') return '고른 제목은 글의 일부만 다루거나 글의 방향과 맞지 않아요. 제목은 글 전체의 핵심(주장)을 담아야 해요.';
  if(t==='topic') return '고른 답은 글에 나온 일부 내용이거나 글이 말하지 않은 내용이에요. 글 전체에서 반복되는 핵심어가 들어간 선택지를 고르세요.';
  if(t==='order') return '정답 순서는 <b>'+ORDER_OPTS[q.a]+'</b>예요. 아래에 정답 순서대로 해석을 붙여 두었어요. 각 단락 첫 문장의 지시어·연결어를 확인해 보세요.';
  if(t==='insert'){ var ins=buildInsert(q); return '주어진 문장은 <b>( '+CIRC[ins.answer]+' )</b> 자리에 들어가요. 아래 근거에서 주어진 문장의 앞뒤 문장이 어떻게 연결되는지 보세요.'; }
  if(t==='ox') return '정답은 <b>'+q.a+'</b>예요.';
  if(t==='fill') return '정답은 <b>'+escHTML(q.opts? q.a : q.ans[0])+'</b>예요. 띄어쓰기는 상관없지만 철자는 정확해야 해요.';
  return '선택지를 지문(또는 문법 규칙)과 하나씩 다시 대조해 보세요.';
}
function explainHTML(q,s,ok,perm){
  var h='';
  if(q.type==='subj'){
    h+='<div class="exp '+(ok?'ok':'bad')+'"><b>'+(ok?'⭕ 맞음으로 채점':'❌ 틀림으로 채점')+'</b><br><b>[모범 답안]</b> '+q.ans+'<br><b>[채점 포인트]</b> '+escHTML(q.point||'')+'</div>';
    if(!ok) h+='<div class="why"><div class="wt">🤔 다시 쓸 때 체크</div><p class="tip">💡 '+TIPS.subj+'</p></div>';
    return h+evidenceHTML(q,!ok);
  }
  if(ok) h+='<div class="exp ok"><b>⭕ 정답!</b> '+escHTML(q.exp)+'</div>';
  else {
    h+='<div class="exp bad"><b>❌ 오답</b><div class="cmp"><span>내가 고른 답</span>'+myLabel(q,s,perm)+'</div><div class="cmp"><span>정답</span><b>'+ansLabel(q,perm)+'</b></div></div>';
    h+='<div class="why"><div class="wt">🤔 왜 틀렸을까?</div><p>'+reasonHTML(q,s)+'</p><p><b>📌 해설</b> '+escHTML(q.exp)+'</p><p class="tip">💡 <b>'+TYPE_NAME[q.type]+' 푸는 요령</b> '+TIPS[q.type]+'</p></div>';
  }
  return h+evidenceHTML(q,!ok);
}
// 근거 문장 + 해석
function refSents(ref){
  var r=parseRef(ref), out=[];
  for(var k=r.from;k<=r.to;k++){ var x=r.para.s[k-1]; out.push({en:x[0], kr:x[2]||x[1], loc:r.si+'단락 '+r.pi+'문단 '+k+'문장'}); }
  return out;
}
function evTargets(q){
  if(q.type==='blank') return Array.isArray(q.blank)? q.blank : [q.blank];
  if((q.type==='vocab'||q.type==='grammar') && !q.legacy) return [q.marks[q.wrong]];
  if(q.ul) return [q.ul];
  return [];
}
function hl(en,tg){
  var spans=[], lo=en.toLowerCase();
  tg.forEach(function(t){ var i=lo.indexOf(t.toLowerCase()); if(i>=0) spans.push([i,i+t.length]); });
  spans.sort(function(a,b){return a[0]-b[0];});
  var o='', l=0;
  spans.forEach(function(sp){ if(sp[0]<l) return; o+=escHTML(en.slice(l,sp[0]))+'<b class="hl">'+escHTML(en.slice(sp[0],sp[1]))+'</b>'; l=sp[1]; });
  return o+escHTML(en.slice(l));
}
function sentRow(s,tg){ return '<div class="evs"><span class="loc">'+s.loc+'</span>'+(s.tag?'<span class="tg">'+s.tag+'</span>':'')+'<div class="en">'+hl(s.en,tg)+'</div><div class="kr">'+escHTML(s.kr)+'</div></div>'; }
function evidenceHTML(q, open){
  if(!PASSAGES[q.p]) return '';
  var all=[], tg=evTargets(q), key=[];
  if(q.type==='order'){
    var letters=ORDER_OPTS[q.a].match(/[ABC]/g);
    var refs=[[q.given,'주어진 글']].concat(letters.map(function(L){ return [q.parts['ABC'.indexOf(L)],'('+L+')']; }));
    refs.forEach(function(r){ var ss=refSents(r[0]); ss[0].tag=r[1]; all=all.concat(ss); });
    return '<details class="evall"'+(open?' open':'')+'><summary>📖 정답 순서대로 읽기 (해석 포함)</summary>'+all.map(function(s){return sentRow(s,[]);}).join('')+'</details>';
  }
  if(!q.src) return '';
  q.src.forEach(function(r){ all=all.concat(refSents(r)); });
  if(q.type==='insert'){
    var rem=refSentences(q.remove)[0], idx=-1;
    all.forEach(function(s,i){ if(s.en===rem){ idx=i; s.tag='👉 주어진 문장 (원래 자리)'; } });
    key=all.slice(Math.max(0,idx-1), idx+2);
  } else if(tg.length){
    key=all.filter(function(s){ return tg.some(function(t){ return s.en.toLowerCase().indexOf(t.toLowerCase())>=0; }); });
  }
  var h='';
  if(key.length && open) h+='<div class="evkey"><div class="wt">🔑 근거 문장</div>'+key.map(function(s){return sentRow(s,tg);}).join('')+'</div>';
  h+='<details class="evall"'+(open && !key.length?' open':'')+'><summary>📖 이 부분 지문 해석 보기 ('+all.length+'문장)</summary>'+all.map(function(s){return sentRow(s,tg);}).join('')+'</details>';
  return h;
}

// ---------- 답 처리 ----------
function findQ(id){ return QUESTIONS.find(function(q){return q.id===id;}); }
function ans(mode,id,kind,val){
  var q=findQ(id);
  if(isGraded(q, curState(mode,q))) return;
  var ok, st, pick, v;
  if(kind==='mcq'){ ok=val===answerIndex(q); st={pick:val, ok:ok}; pick=stripTags(optionList(q)[val]); }
  else if(kind==='ox'){ ok=val===q.a; st={v:val, ok:ok}; pick=val; }
  else if(kind==='fopt'){ v=q.opts[val]; ok=v===q.a; st={v:v, ok:ok}; pick=v; }
  else { v=document.getElementById('in_'+id).value.trim(); if(!v){ toast('⚠️ 답을 입력해 주세요', true); return; }
    ok=q.ans.some(function(a){ return normAns(a)===normAns(v); }); st={v:v, ok:ok}; pick=v; }
  finish(mode,q,st,ok,pick);
}
function finish(mode,q,st,ok,pick){
  record(q,ok,pick);
  if(mode==='quiz'){ store.ans[q.id]=st; save(); refreshQ(q.id); toast(ok?'⭕ 정답! 해설도 확인해 보세요':'❌ 아쉬워요 — "왜 틀렸을까?"를 꼭 읽어 보세요', !ok); }
  else revResult(q,st,ok);
}
function showSubj(mode,id){
  var t=document.getElementById('ta_'+id).value, st={text:t, st:'shown'};
  if(mode==='quiz'){ store.ans[id]=st; save(); refreshQ(id); }
  else { store.rev.cur={id:id, st:st, salt:qSalt('rev',findQ(id))}; save(); render(); scrollToRev(); }
  toast('📝 모범 답안과 비교해 보고 ⭕/❌를 눌러 주세요');
}
function markSubj(mode,id,v){
  var q=findQ(id); if(isGraded(q,curState(mode,q))) return;
  var t=document.getElementById('ta_'+id).value;
  finish(mode,q,{text:t, st:v}, v==='ok', '(서술형) '+t.slice(0,60));
}
function refreshQ(id){
  var q=findQ(id), el=document.getElementById('quiz_'+id); if(!el) return;
  var n=qlist.indexOf(id)+1; var tmp=document.createElement('div'); tmp.innerHTML=qHTML(q,n,'quiz'); el.replaceWith(tmp.firstChild);
  var bar=document.getElementById('setbar'); if(bar) bar.innerHTML=setbarHTML(qlist.map(findQ).filter(Boolean));
  persistUI();
}
function retry(id){ delete store.ans[id]; save(); refreshQ(id); toast('↺ 이 문제를 다시 풀 수 있어요'); }

// ---------- 시험 계획 (D-day) ----------
function toggleRead(){ var D=dayRec(); D.read=!D.read; save(); render(); toast(D.read?'✅ 오늘 지문 읽기 완료!':'지문 읽기 체크를 풀었어요'); }
function planHTML(){
  var t=today(), D=dayRec(t), left=dayDiff(t,EXAM_DAY);
  revSync(); var R=store.rev, nNote=noteCount();
  var h='<div class="card"><div class="dday">'+(left>0?'📅 기말고사 D-'+left:left===0?'📅 오늘 시험! 화이팅 💪':'🎉 시험 끝! 수고했어요')+' <span class="muted" style="font-size:13px;font-weight:700">12/17(목) 시험 · 수요일까지 매일 오답 점검</span></div><div class="days">';
  PLAN_DAYS.forEach(function(d){
    var r=store.days[d]||{}, cls=d===t?' today':(d<t?' past':'');
    var ic=r.revDone?'✅':(d===t?'👉':(d<t?(r.solved?'△':'—'):''));
    h+='<div class="day'+cls+'"><div>'+mdw(d)+'</div><div class="ic">'+ic+'</div><div class="n">'+(r.solved?r.solved+'문제':'')+'</div></div>';
  });
  h+='</div><div class="lbl" style="margin-bottom:6px">✅ 오늘 할 일</div>';
  var revOk = R.queue.length===0 && (R.passed.length>0);
  var revTxt = revOk? '오늘의 오답 점검 끝! ('+R.passed.length+'문제 통과)' : (R.queue.length? '오늘의 오답 점검 끝내기 — 남은 '+R.queue.length+'문제' : '오늘의 오답 점검 — 아직 오답이 없어요 (문제를 풀면 틀린 게 여기 모여요)');
  h+='<div class="check'+(revOk?' done':'')+'" onclick="go(\'rev\')"><span>'+(revOk?'✅':'⬜')+'</span><span>'+revTxt+'</span></div>';
  var mN=mockNoteCount(); if(mN) h+='<div class="check" onclick="go(\'note\')"><span>⬜</span><span>모의고사 오답 다시 풀기 — 남은 '+mN+'문제 (오답 정리 맨 위)</span></div>';
  h+='<div class="check'+(D.solved>=20?' done':'')+'" onclick="go(\'quiz\')"><span>'+(D.solved>=20?'✅':'⬜')+'</span><span>문제 20개 이상 풀기 — 오늘 '+D.solved+'개 풀었어요 (약한 유형 위주로!)</span></div>';
  h+='<div class="check'+(D.read?' done':'')+'" onclick="toggleRead()"><span>'+(D.read?'✅':'⬜')+'</span><span>지문 하나 골라 직역·의역 탭으로 처음부터 끝까지 다시 읽기 (누르면 체크)</span></div>';
  if(view!=='rev' && R.queue.length) h+='<button class="btn big redo" style="margin-top:6px" onclick="go(\'rev\')">🔁 오늘의 오답 점검 시작 (남은 '+R.queue.length+'문제)</button>';
  h+='</div>';
  return h;
}

// ---------- 오늘의 오답 점검 ----------
function revSync(){
  var t=today();
  if(!store.rev || store.rev.day!==t) store.rev={day:t, queue:[], passed:[], tries:{}, cur:null};
  var R=store.rev;
  QUESTIONS.filter(inNote).sort(function(a,b){ return store.log[b.id].w-store.log[a.id].w; }).forEach(function(q){
    if(R.queue.indexOf(q.id)<0 && R.passed.indexOf(q.id)<0) R.queue.push(q.id);
  });
  R.queue=R.queue.filter(function(id){ var q=findQ(id); return q && (inNote(q) || (R.cur && R.cur.id===id)); });
  if(!R.queue.length && R.passed.length) dayRec(t).revDone=true;
}
function scrollToRev(){ var el=document.getElementById('rev-top'); if(el) window.scrollTo(0, el.offsetTop-64); }
function revResult(q,st,ok){
  var R=store.rev, L=store.log[q.id];
  R.cur={id:q.id, st:st, ok:ok, salt:qSalt('rev',q)};
  R.tries[q.id]=(R.tries[q.id]||0)+1;
  if(ok){ if(L.days.indexOf(today())<0) L.days.push(today()); if(L.days.length>=2){ L.grad=true; R.cur.grad=true; } }
  save(); render(); scrollToRev();
  toast(ok?(R.cur.grad?'🎓 졸업! 이 문제는 오답노트에서 빠져요':'⭕ 통과! 내일 한 번 더 맞히면 졸업이에요'):'❌ 아직이에요 — 이유를 읽고, 뒤에서 다시 도전!', !ok);
}
function revNext(){
  var R=store.rev, c=R.cur; if(!c || c.ok===undefined) return;
  var i=R.queue.indexOf(c.id); if(i>=0) R.queue.splice(i,1);
  if(c.ok){ if(R.passed.indexOf(c.id)<0) R.passed.push(c.id); } else R.queue.push(c.id);
  R.cur=null; save();
  busy(c.ok?'🔁 다음 문제 꺼내는 중…':'🔁 이 문제는 뒤로 보내고 다음 문제 꺼내는 중…','', function(){ render(); scrollToRev(); });
}
function revHTML(){
  revSync();
  var R=store.rev, total=R.queue.length+R.passed.length;
  var h=planHTML();
  h+='<div class="card" id="rev-top"><h2>🔁 오늘의 오답 점검</h2>'
   +'<div class="rules">❌ 틀린 문제는 자동으로 여기 모여요 (자주 틀린 문제부터)<br>⭕ 맞히면 오늘은 통과 → 다음 문제로<br>🔁 틀리면 맨 뒤로 가서, 맞힐 때까지 계속 다시 나와요 (보기 순서도 바뀌어요)<br>🎓 서로 다른 이틀 맞히면 졸업 — 오답노트에서 빠져요</div>';
  if(!total){
    h+='<div class="done-card">아직 오답이 없어요 🙂<br><span class="muted">문제 풀기에서 틀린 문제가 자동으로 여기 모여요.</span><div style="margin-top:10px"><button class="btn" onclick="go(\'quiz\')">✍️ 문제 풀러 가기</button></div></div></div>';
    return h;
  }
  var pct=Math.round(R.passed.length/total*100);
  h+='<div class="row" style="justify-content:space-between;font-weight:800;font-size:14px;margin-bottom:4px"><span>통과 '+R.passed.length+' / '+total+'</span><span>남은 문제 '+R.queue.length+'</span></div><div class="bar"><i style="width:'+pct+'%"></i></div></div>';
  if(!R.queue.length){
    var grad=QUESTIONS.filter(function(q){ var L=store.log[q.id]; return L && L.grad; }).length;
    h+='<div class="card done-card">🎉 <b>오늘 오답 점검 완료!</b><br>오늘 '+R.passed.length+'문제 통과 · 지금까지 졸업 🎓 '+grad+'문제<br><span class="muted">통과한 문제는 내일 한 번 더 나와요. 내일도 맞히면 졸업!</span>'
     +'<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" onclick="go(\'note\')">📒 오답 정리 보기</button><button class="btn ghost" onclick="qset(\'preset\',\'weak\');go(\'quiz\')">🔥 약한 유형 더 풀기</button></div></div>';
    return h;
  }
  var id=R.cur? R.cur.id : R.queue[0], q=findQ(id), L=store.log[id];
  var attempt=(R.tries[id]||0)+((R.cur && R.cur.ok!==undefined)?0:1);
  h+='<div class="revinfo">📝 '+(R.passed.length+1)+'번째 문제 · 지금까지 ❌ '+L.w+'번 틀림'+(attempt>1?' · 오늘 '+attempt+'번째 도전 🔥':'')+(L.days.length?' · 졸업까지 하루 더':'')+'</div>';
  h+=qHTML(q,null,'rev');
  if(R.cur && R.cur.ok!==undefined){
    if(R.cur.ok) h+='<button class="btn big ok2" onclick="revNext()">'+(R.cur.grad?'🎓 졸업! ':'⭕ 통과! ')+'다음 문제 →</button>';
    else h+='<button class="btn big redo" onclick="revNext()">🔁 이유 다 읽었어요 — 다음 문제로 (이 문제는 뒤에서 다시 나와요)</button>';
  }
  return h;
}

// ---------- 오답 정리 ----------
var noteFilter='now';
function setNoteFilter(f){ noteFilter=f; render(); }
function shortStem(q){
  if(q.q) return escHTML(q.q.length>90? q.q.slice(0,90)+'…' : q.q);
  var k=q.k || (STEMS[stemKey(q)]||[''])[0];
  if((q.type==='vocab'||q.type==='grammar') && !q.legacy) k+=' <span class="muted">('+escHTML(q.as)+' → '+escHTML(q.marks[q.wrong])+')</span>';
  return k+(q.src? ' <span class="muted">· '+srcLabel(q)+'</span>':'');
}
function ansText(q){
  if(q.type==='subj') return q.ans;
  if(q.type==='ox') return q.a;
  if(q.type==='fill') return escHTML(q.opts? q.a : q.ans[0]);
  return escHTML(stripTags(optionList(q)[answerIndex(q)]));
}
function noteHTML(){
  var h=mockNoteHTML(), T=typeStats(), keys=Object.keys(T);
  h+='<div class="card"><h2>📊 유형별 정답률 (약한 유형부터)</h2>';
  if(!keys.length) h+='<div class="muted">아직 푼 기록이 없어요. 문제를 풀면 여기에 유형별 정답률이 나와요.</div>';
  else {
    keys.sort(function(a,b){ return (1-T[a].w/T[a].att)-(1-T[b].w/T[b].att); });
    var worst=keys[0];
    if(T[worst].w) h+='<div class="notice" style="margin-bottom:8px">😣 지금 가장 약한 유형: <b>'+TYPE_NAME[worst]+'</b> (정답률 '+Math.round((1-T[worst].w/T[worst].att)*100)+'%)<br>💡 '+TIPS[worst]+'</div>';
    keys.forEach(function(t){
      var acc=Math.round((1-T[t].w/T[t].att)*100), cls=acc<50?' low':acc<80?' mid':'';
      h+='<div class="trow"><b>'+TYPE_NAME[t]+'</b><div><div class="bar'+cls+'"><i style="width:'+acc+'%"></i></div><div class="r">'+acc+'% · 틀림 '+T[t].w+' / 시도 '+T[t].att+'</div></div><button class="btn ghost" style="padding:6px 10px;font-size:13px" onclick="practiceType(\''+t+'\')">더 풀기</button></div>';
    });
  }
  h+='</div>';
  var list=QUESTIONS.filter(function(q){ var L=store.log[q.id]; if(!L || !L.w) return false;
    if(noteFilter==='now') return !L.grad; if(noteFilter==='often') return L.w>=2; return !!L.grad; });
  list.sort(function(a,b){ var A=store.log[a.id], B=store.log[b.id]; return B.w-A.w || (B.lw||'').localeCompare(A.lw||''); });
  var cnt=function(f){ return QUESTIONS.filter(function(q){ var L=store.log[q.id]; if(!L||!L.w) return false; return f==='now'?!L.grad:f==='often'?L.w>=2:!!L.grad; }).length; };
  h+='<div class="card"><h2>📒 오답 정리</h2><div class="chips">'
   +[['now','지금 오답'],['often','😣 자주 틀림(2번 이상)'],['grad','🎓 졸업한 문제']].map(function(f){ return '<button class="chip'+(noteFilter===f[0]?' on':'')+'" onclick="setNoteFilter(\''+f[0]+'\')">'+f[1]+' <small>'+cnt(f[0])+'</small></button>'; }).join('')+'</div>';
  if(noteCount()) h+='<button class="btn big redo" style="margin-bottom:10px" onclick="go(\'rev\')">🔁 오늘의 오답 점검 하러 가기</button>';
  if(!list.length) h+='<div class="muted">해당하는 문제가 없어요.</div>';
  list.forEach(function(q){
    var L=store.log[q.id];
    h+='<details class="nitem"><summary><span class="badge">'+TYPE_NAME[q.type]+'</span><span class="badge gray">'+srcName(q.p)+'</span><span class="badge red">❌ '+L.w+'번</span>'+(L.grad?'<span class="badge">🎓 졸업</span>':'')+'<br>'+shortStem(q)+'</summary><div class="body">'
     +'<div class="exp bad"><div class="cmp"><span>내가 고른 오답</span>'+escHTML(L.pick||'-')+'</div><div class="cmp"><span>정답</span><b>'+ansText(q)+'</b></div></div>'
     +(q.exp?'<div class="why"><p style="margin:0"><b>📌 해설</b> '+escHTML(q.exp)+'</p><p class="tip">💡 <b>'+TYPE_NAME[q.type]+' 요령</b> '+TIPS[q.type]+'</p></div>':'')
     +evidenceHTML(q,true)+'</div></details>';
  });
  h+='</div>';
  return h;
}

// ---------- 통계·초기화 ----------
function updateStats(){
  var tried=0, r=0, w=0;
  QUESTIONS.forEach(function(q){ var L=store.log[q.id]; if(L){ tried++; r+=L.r; w+=L.w; } });
  document.getElementById('st-solved').textContent = tried+' / '+QUESTIONS.length;
  document.getElementById('st-rate').textContent = (r+w)? Math.round(r/(r+w)*100)+'%' : '-';
  document.getElementById('st-wrong').textContent = (noteCount()+mockNoteCount())+'개';
}
function askReset(){ document.getElementById('reset-area').innerHTML='<span class="muted">정말 모든 기록(오답노트 포함)을 지울까요?</span> <button class="btn" style="background:#dc2626" onclick="doReset()">예</button> <button class="btn ghost" onclick="cancelReset()">취소</button>'; }
function cancelReset(){ document.getElementById('reset-area').innerHTML='<button class="btn ghost" onclick="askReset()">🔄 기록 초기화</button>'; }
function doReset(){ store.ans={}; store.clinic={}; store.log={}; store.days={}; store.rev=null; save(); cancelReset(); render(); toast('🔄 기록을 모두 지웠어요'); }

render(); updateStats();
