// 📝 모의 기말고사 화면 (객관식 16 + 주관식 9, 3회분) — data: mock_data.js
var mockI = 0, mockOnlyWrong = false;
function mockStore(i){ store.mock = store.mock || {}; return store.mock[i] = store.mock[i] || {ans:{}, done:false, self:{}}; }
var CIRC5 = ['①','②','③','④','⑤'];
// 보기 순서 섞기(정답 위치 고르게) — 어법 ①~⑤, 순서 (A)(B)(C) 문제는 그대로
function mockOrder(ei, qi, q){
  if(/^[①②③④⑤]$/.test(q.o[0]) || /^\(/.test(q.o[0])) return [0,1,2,3,4];
  var a=[0,1,2,3,4], s=(ei+1)*7919+(qi+1)*104729;
  for(var i=4;i>0;i--){ s=(s*1103515245+12345)%2147483648; var j=s%(i+1); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function normAns(x){ return String(x||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim(); }
function mockGrade(ei, qi){
  var q=MOCKS[ei].qs[qi], st=mockStore(ei), v=st.ans[qi];
  if(q.k==='mc') return v===undefined ? false : mockOrder(ei,qi,q)[v]===q.a;
  if(q.k==='fill') return q.a.some(function(a){ return normAns(a)===normAns(v); });
  return st.self[qi]; // 'o' | 'h' | 'x' | undefined
}
function mockScore(ei){
  var qs=MOCKS[ei].qs, pts=0, mc=0, fill=0, tr=0;
  qs.forEach(function(q,qi){ var g=mockGrade(ei,qi);
    if(q.k==='mc'){ if(g){ pts+=1; mc++; } }
    else if(q.k==='fill'){ if(g){ pts+=1; fill++; } }
    else { if(g==='o'){ pts+=1; tr++; } else if(g==='h'){ pts+=0.5; } } });
  return {pct:Math.round(pts/qs.length*100), mc:mc, fill:fill, tr:tr};
}
function mockCardHTML(){
  var h='<div class="card mock-card"><h2>📝 모의 기말고사 (3회분)</h2><div class="muted">실제 시험처럼 객관식 16 + 주관식 9 · 범위 전체(학습지 위주) · 주관식은 표현 채워 넣기·문장 해석</div><div class="row" style="margin-top:8px">';
  MOCKS.forEach(function(m,i){ var st=(store.mock||{})[i]; var sc=st&&st.done? ' <b>'+mockScore(i).pct+'점</b>':'';
    h+='<button class="btn'+(st&&st.done?' ghost':'')+'" onclick="openMock('+i+')">'+(i+1)+'회'+sc+'</button>'; });
  h+='</div>';
  var n=mockNoteCount(); if(n) h+='<div class="check" style="margin-top:8px" onclick="go(\'note\')"><span>❗</span><span>모의고사 오답 '+n+'문제 — 오답 정리에서 다시 풀기</span></div>';
  return h+'</div>';
}
function openMock(i){ busy('📝 '+MOCKS[i].title+' 여는 중…','', function(){ mockI=i; mockOnlyWrong=false; view='mock'; render(); window.scrollTo(0,0); }); }
function mockText(t){ return String(t).replace(/\n/g,'<br>'); }
function mockHTML(){
  var ei=mockI, M=MOCKS[ei], st=mockStore(ei), done=st.done;
  var h='<div class="card mock-head"><div class="row" style="justify-content:space-between"><h2 style="margin:0">'+M.title+'</h2><button class="btn ghost" onclick="go(\'home\')">← 홈</button></div>'
   +'<div class="muted">객관식 16문항 · 주관식 9문항 (빈칸 5 · 해석 4) · 시간 재고 풀어 보기: 45분</div>';
  if(done){ var s=mockScore(ei);
    h+='<div class="mock-score">'+s.pct+'점 <span class="muted">객관식 '+s.mc+'/16 · 빈칸 '+s.fill+'/5 · 해석 '+s.tr+'/4</span></div>'
     +'<div class="row"><button class="btn ghost" onclick="mockToggleWrong()">'+(mockOnlyWrong?'전체 보기':'❌ 틀린 것만 보기')+'</button><button class="btn ghost" onclick="mockRetry()">🔄 다시 풀기</button><button class="btn ghost" onclick="window.print()">🖨️ 인쇄</button></div>';
  } else h+='<div class="row"><button class="btn ghost" onclick="window.print()">🖨️ 시험지 인쇄</button></div>';
  h+='</div>';
  var lastK='';
  M.qs.forEach(function(q,qi){
    var g=done? mockGrade(ei,qi) : null, ok = q.k==='tr' ? g==='o' : g;
    if(done && mockOnlyWrong && ok) return;
    if(q.k!==lastK && q.k!=='tr'){ h+='<div class="mock-part">'+(q.k==='mc'?'Ⅰ. 객관식':'Ⅱ. 주관식')+'</div>'; } lastK = q.k==='tr'?'fill':q.k;
    var cls = !done ? '' : q.k==='tr' ? (g==='o'?' ok':g==='h'?' half':g==='x'?' bad':'') : (ok?' ok':' bad');
    h+='<div class="card mock-q'+cls+'" id="mq-'+qi+'"><div class="qn"><b>'+(qi+1)+'.</b> <span class="badge gray">'+q.src+'</span>'+(q.k==='fill'?'<span class="badge">빈칸</span>':q.k==='tr'?'<span class="badge">해석</span>':'')+(done&&q.k!=='tr'?(ok?' ✅':' ❌'):'')+'</div>'
      +'<div class="mock-stem">'+q.q+'</div>';
    if(q.k!=='tr') h+='<div class="mock-text">'+mockText(q.text)+'</div>'; else h+='<div class="mock-text en">'+mockText(q.text)+'</div>';
    if(q.k==='mc'){
      var ord=mockOrder(ei,qi,q), num=/^[①②③④⑤]$/.test(q.o[0]);
      ord.forEach(function(oi,pos){
        var sel=st.ans[qi]===pos, c='opt';
        if(done){ if(oi===q.a) c+=' right'; else if(sel) c+=' wrong'; } else if(sel) c+=' sel';
        h+='<button class="'+c+'" '+(done?'disabled':'onclick="mockPick('+qi+','+pos+')"')+'>'+(num?q.o[oi]:CIRC5[pos]+' '+q.o[oi])+'</button>';
      });
    } else if(q.k==='fill'){
      h+='<input class="mock-in" '+(done?'disabled ':'')+'value="'+escAttr(st.ans[qi]||'')+'" placeholder="정답 쓰기" oninput="mockType('+qi+',this.value)" autocomplete="off" autocapitalize="off" spellcheck="false">';
    } else {
      h+='<textarea class="mock-in" rows="2" '+(done?'disabled ':'')+'placeholder="우리말로 해석 쓰기" oninput="mockType('+qi+',this.value)">'+escAttr(st.ans[qi]||'')+'</textarea>';
    }
    if(done){
      if(q.k==='mc') h+='<div class="mock-exp">정답 '+CIRC5[mockOrder(ei,qi,q).indexOf(q.a)]+' · '+q.e+'</div>';
      else if(q.k==='fill') h+='<div class="mock-exp">정답: <b>'+q.a[0]+'</b> · '+q.e+'</div>';
      else {
        h+='<div class="mock-exp">모범 해석: <b>'+q.a+'</b><br>채점 포인트: '+q.keys.map(function(k){return '☑ '+k;}).join(' &nbsp; ')+'</div>'
         +'<div class="row mock-self"><span class="muted">내 해석을 포인트와 비교해서 스스로 채점:</span>'
         +['o','h','x'].map(function(v){ var L={o:'⭕ 다 맞음',h:'🔺 일부',x:'❌ 틀림'}[v]; return '<button class="btn ghost'+(g===v?' on':'')+'" onclick="mockSelf('+qi+',\''+v+'\')">'+L+'</button>'; }).join('')+'</div>';
      }
    }
    h+='</div>';
  });
  if(!done) h+='<div class="card"><button class="btn" style="width:100%;padding:14px" onclick="mockSubmit()">✅ 제출하고 채점하기</button><div class="muted" style="margin-top:6px">객관식·빈칸은 자동 채점, 해석은 모범 답안과 비교해서 스스로 채점해요.</div></div>';
  return h;
}
function escAttr(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }
function mockPick(qi,pos){ var st=mockStore(mockI); st.ans[qi]=pos; save();
  var box=document.getElementById('mq-'+qi); if(box) box.querySelectorAll('.opt').forEach(function(b,i){ b.classList.toggle('sel', i===pos); }); }
function mockType(qi,v){ mockStore(mockI).ans[qi]=v; save(); }
function mockSubmit(){
  var st=mockStore(mockI), qs=MOCKS[mockI].qs, empty=qs.filter(function(q,qi){ return st.ans[qi]===undefined || st.ans[qi]===''; }).length;
  if(empty && !confirm('아직 안 푼 문제가 '+empty+'개 있어요. 그래도 제출할까요?')) return;
  st.done=true; st.at=new Date().toISOString();
  qs.forEach(function(q,qi){ if(q.k==='tr') return; var L=mlog(), e=L[mKey(mockI,qi)];
    if(!mockGrade(mockI,qi)) mockLogWrong(mockI,qi,mockPickText(mockI,qi));
    else if(e && !e.grad && e.lw!==today()){ if(e.days.indexOf(today())<0) e.days.push(today()); if(e.days.length>=2) e.grad=true; } });
  save(); render(); window.scrollTo(0,0); toast('채점 완료! 해석 문제는 직접 ⭕🔺❌ 눌러 채점해 주세요');
}
function mockSelf(qi,v){ var S=mockStore(mockI).self, prev=S[qi], bad=function(x){ return x==='x'||x==='h'; };
  if(bad(v) && !bad(prev)) mockLogWrong(mockI,qi,mockPickText(mockI,qi)); else if(!bad(v) && bad(prev)) mockUnlog(mockI,qi);
  S[qi]=v; save(); var y=window.scrollY; render(); window.scrollTo(0,y); }
function mockToggleWrong(){ mockOnlyWrong=!mockOnlyWrong; render(); window.scrollTo(0,0); }
function mockRetry(){ if(!confirm('이 회차 답을 지우고 처음부터 다시 풀까요?')) return; store.mock[mockI]={ans:{}, done:false, self:{}}; mockOnlyWrong=false; save(); render(); window.scrollTo(0,0); }
