// 📝 모의고사 오답 → 오답 정리로 모으고, 서로 다른 이틀 맞히면 졸업 (기존 오답노트와 같은 규칙)
var mockRe = {}; // 오답 정리에서 다시 푼 결과 (화면 상태)
function mlog(){ return store.mlog = store.mlog || {}; }
function mKey(ei,qi){ return ei+'-'+qi; }
function mockLogWrong(ei,qi,pick){
  var L=mlog(), k=mKey(ei,qi), e=L[k]||(L[k]={w:0,days:[]});
  e.w++; e.lw=today(); e.pick=pick; e.days=[]; e.grad=false;
}
function mockUnlog(ei,qi){ // 해석 자가채점을 ⭕로 고쳤을 때, 방금 그 제출로 생긴 오답이면 되돌림
  var L=mlog(), k=mKey(ei,qi), e=L[k]; if(!e) return;
  if(e.w<=1 && e.lw===today() && !e.days.length) delete L[k]; else { e.w=Math.max(1,e.w-1); }
}
function mockPickText(ei,qi){
  var q=MOCKS[ei].qs[qi], v=mockStore(ei).ans[qi];
  if(v===undefined || v==='') return '(안 씀)';
  if(q.k==='mc'){ var oi=mockOrder(ei,qi,q)[v]; return q.o[oi]; }
  return String(v);
}
function mockNoteList(f){
  var L=mlog(); return Object.keys(L).filter(function(k){ var e=L[k]; return f==='grad'? e.grad : !e.grad; })
    .sort(function(a,b){ return L[b].w-L[a].w || a.localeCompare(b,undefined,{numeric:true}); });
}
function mockNoteCount(){ return mockNoteList('now').length; }
function mockReOrder(ei,qi,q,salt){
  if(/^[①②③④⑤]$/.test(q.o[0]) || /^\(/.test(q.o[0])) return [0,1,2,3,4];
  var a=[0,1,2,3,4], s=(ei+3)*7919+(qi+5)*104729+salt*31337;
  for(var i=4;i>0;i--){ s=(s*1103515245+12345)%2147483648; var j=s%(i+1); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function mockReResult(k,ok,pick){
  var e=mlog()[k], r=mockRe[k];
  r.done=true; r.ok=ok; r.pick=pick;
  if(ok){ if(e.days.indexOf(today())<0) e.days.push(today()); if(e.days.length>=2){ e.grad=true; r.grad=true; } }
  else { e.w++; e.lw=today(); e.pick=pick; e.days=[]; }
  save(); var y=window.scrollY; render(); window.scrollTo(0,y);
  toast(ok?(r.grad?'🎓 졸업! 이 문제는 오답노트에서 빠져요':'⭕ 통과! 다른 날 한 번 더 맞히면 졸업이에요'):'❌ 아직이에요 — 해설을 읽고 다시 도전!', !ok);
}
function mockRePick(k,oi){ var p=k.split('-'), q=MOCKS[+p[0]].qs[+p[1]]; if(mockRe[k].done) return; mockReResult(k, oi===q.a, q.o[oi]); }
function mockReFill(k){ var p=k.split('-'), q=MOCKS[+p[0]].qs[+p[1]], v=(document.getElementById('mre-'+k)||{}).value||''; if(!v.trim()){ toast('⚠️ 답을 써 주세요', true); return; }
  mockReResult(k, q.a.some(function(a){ return normAns(a)===normAns(v); }), v.trim()); }
function mockReShow(k){ var el=document.getElementById('mre-'+k); mockRe[k].text=el?el.value:''; mockRe[k].shown=true; var y=window.scrollY; render(); window.scrollTo(0,y); }
function mockReSelf(k,ok){ mockReResult(k, ok, '(해석) '+(mockRe[k].text||'').slice(0,60)); }
function mockReAgain(k){ var r=mockRe[k]; mockRe[k]={salt:(r.salt||0)+1}; var y=window.scrollY; render(); window.scrollTo(0,y); }
var mockNoteF='now';
function mockNoteSet(f){ mockNoteF=f; var y=window.scrollY; render(); window.scrollTo(0,y); }
function mockNoteHTML(){
  var L=mlog(), list=mockNoteList(mockNoteF);
  var h='<div class="card" id="mock-note"><h2>📝 모의고사 오답</h2>'
   +'<div class="rules">모의고사에서 틀린 문제(해석은 🔺·❌)가 자동으로 여기 모여요 · 여기서 다시 풀어 ⭕ → 서로 다른 이틀 맞히면 🎓 졸업 · 틀리면 처음부터</div>'
   +'<div class="chips">'+[['now','지금 오답'],['grad','🎓 졸업한 문제']].map(function(f){ return '<button class="chip'+(mockNoteF===f[0]?' on':'')+'" onclick="mockNoteSet(\''+f[0]+'\')">'+f[1]+' <small>'+mockNoteList(f[0]).length+'</small></button>'; }).join('')+'</div>';
  if(!list.length) return h+'<div class="muted">'+(mockNoteF==='now'?'모의고사 오답이 없어요. 모의고사를 풀고 제출하면 틀린 문제가 여기 모여요.':'아직 졸업한 문제가 없어요.')+'</div></div>';
  list.forEach(function(k){
    var p=k.split('-'), ei=+p[0], qi=+p[1], q=MOCKS[ei].qs[qi], e=L[k], r=mockRe[k]||(mockRe[k]={salt:0});
    h+='<div class="q mock-q'+(r.done?(r.ok?' done-ok':' done-bad'):'')+'"><div class="qn"><span class="badge">'+(ei+1)+'회 '+(qi+1)+'번</span><span class="badge gray">'+q.src+'</span><span class="badge red">❌ '+e.w+'번</span>'+(e.grad?'<span class="badge">🎓 졸업</span>':e.days.length?'<span class="badge">졸업까지 하루 더</span>':'')+'</div>'
     +'<div class="mock-stem">'+q.q+'</div><div class="mock-text'+(q.k==='tr'?' en':'')+'">'+mockText(q.text)+'</div>';
    if(q.k==='mc'){
      var ord=mockReOrder(ei,qi,q,r.salt), num=/^[①②③④⑤]$/.test(q.o[0]);
      ord.forEach(function(oi,pos){ var c='opt'; if(r.done){ if(oi===q.a) c+=' right'; else if(q.o[oi]===r.pick) c+=' wrong'; }
        h+='<button class="'+c+'" '+(r.done?'disabled':'onclick="mockRePick(\''+k+'\','+oi+')"')+'>'+(num?q.o[oi]:CIRC5[pos]+' '+q.o[oi])+'</button>'; });
    } else if(q.k==='fill'){
      h+='<div class="row" style="flex-wrap:nowrap"><input class="mock-in" id="mre-'+k+'" '+(r.done?'disabled value="'+escAttr(r.pick)+'"':'')+' placeholder="정답 쓰기" autocomplete="off" autocapitalize="off" spellcheck="false" onkeydown="if(event.key===\'Enter\')mockReFill(\''+k+'\')">'+(r.done?'':'<button class="btn" onclick="mockReFill(\''+k+'\')">확인</button>')+'</div>';
    } else {
      h+='<textarea class="mock-in" rows="2" id="mre-'+k+'" '+(r.shown?'disabled':'')+' placeholder="우리말로 해석 쓰기">'+escAttr(r.text||'')+'</textarea>';
      if(!r.shown) h+='<div class="row" style="margin-top:6px"><button class="btn" onclick="mockReShow(\''+k+'\')">모범 해석 보기</button></div>';
    }
    var showExp = r.done || (q.k==='tr' && r.shown);
    if(showExp){
      if(q.k==='mc') h+='<div class="mock-exp">정답: <b>'+q.o[q.a]+'</b><br>'+q.e+'</div>';
      else if(q.k==='fill') h+='<div class="mock-exp">정답: <b>'+q.a[0]+'</b> · '+q.e+'</div>';
      else h+='<div class="mock-exp">모범 해석: <b>'+q.a+'</b><br>채점 포인트: '+q.keys.map(function(x){return '☑ '+x;}).join(' &nbsp; ')+'</div>';
    } else {
      h+='<details class="evall"><summary>지난번 내 답 보기</summary><div style="padding:6px 2px">'+escAttr(e.pick||'-')+'</div></details>';
    }
    if(q.k==='tr' && r.shown && !r.done) h+='<div class="row mock-self"><span class="muted">포인트를 다 맞혔나요?</span><button class="btn ok2" onclick="mockReSelf(\''+k+'\',true)">⭕ 다 맞음</button><button class="btn redo" onclick="mockReSelf(\''+k+'\',false)">❌ 아직</button></div>';
    if(r.done && !r.grad) h+='<div class="row" style="margin-top:8px"><button class="btn ghost" style="padding:6px 10px;font-size:13px" onclick="mockReAgain(\''+k+'\')">↺ 한 번 더 풀기</button></div>';
    h+='</div>';
  });
  return h+'</div>';
}
