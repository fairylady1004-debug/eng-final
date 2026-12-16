// ⚡ 시험 직전 요점 정리 + 지문별 숙어 표 — 지문·해석·숙어는 data.js 등에서 그대로 가져온다
var CRAM = {
 A:{ one:'사람은 게으르다는 스미스의 가정이 무기력한 일터를 만들었다 → 사람들은 돈보다 의미·성장·자율성·인정을 원한다 → "무슨 직업?"이 아니라 "어떤 일을, 어떤 조건에서?"를 물어라.',
  who:['Adam Smith — 인간은 본래 게으르다 → 돈과 통제(감시·측정·성과 보상)가 필요 → 산업 자본주의의 토대','Barry Schwartz — 스미스는 사실을 "발견"한 게 아니라 "만들어" 냈다','Studs Terkel — "daily bread가 아니라 daily meaning", a calling, not just a job','교사 사례 — 시험 점수로만 평가 → teach to the test → 인센티브의 역설(perversity of incentives)'],
  key:['A1.2.6','A2.3.4','A2.5.1','A2.5.2','A2.6.1','A3.1.1','A3.4.2','A4.4.2','A5.3.1','A5.4.5'],
  gram:['Imagine / spend + 시간 + <b>-ing</b>','<b>Given</b> the choice = If they were given the choice (수동 분사구문)','<b>The 비교급 ~, the 비교급 …</b> (The more unpleasant the task, the more money …)','If money <b>were</b> ~, people <b>would</b> stop (가정법 과거)','what they do <b>matters</b> — what절 주어 → 단수 동사','make + O + <b>동사원형</b> (make ideas come alive / make a day feel)','<b>so is</b> work that is worth doing (so + V + S 도치)','None of this <b>is</b> — none of + 단수 → 단수 동사'] },
 B:{ one:'케인스는 주 15시간 노동을 예측했지만, 우리는 시간을 채우려고 필요 없는 일(pointless jobs)을 만들었다 → 무의미한 일은 도덕적 상처를 준다 → "이 일이 꼭 있어야 하는가?"를 물어라.',
  who:['Keynes(1930) — 20세기 말엔 주 15시간 근무 예측 → 반대로 더 많이 일함','Marx(19세기) — 자동화로 제조·농업 일자리 소멸 예측(맞음) / 사무·관리·행정직 폭발은 예측 못 함','2015 영국 조사 — 37%가 "내 일은 세상에 의미 있는 기여를 안 한다"','bad job(힘들고 저임금, 그러나 필요: 쓰레기 수거원·농장 노동자·재가 요양 보호사) ≠ pointless job','3유형: flunkies(상사 들러리: 접수원·비서) / box tickers(하는 척 증명: 설문만 만드는 요양원 직원) / taskmasters(관리 필요 없는 사람 관리·불필요한 일 배정)','역설: 정말 중요한 일(간호사·교사·환경미화원)일수록 보수·존중이 가장 적다 (deeply inverted)'],
  key:['B1.1.2','B1.2.6','B1.3.2','B3.1.2','B3.2.2','B4.2.6','B4.3.3','B4.4.3','B5.2.1','B5.5.3'],
  gram:['<b>so</b> advanced <b>that</b> ~ (너무 ~해서 …하다)','a future <b>in which</b> we worked less (전치사 + 관계대명사)','<b>What</b> he didn\'t predict <b>was</b> ~ (what절 주어 → 단수)','a job that [the person doing it secretly suspects] doesn\'t need to be done (삽입절)','<b>whose</b> + 명사 (whose managers / whose job / whose entire role)','<b>, which</b> = 앞 문장 전체 (콤마 뒤 that ✗)','<b>Whether</b> that busyness adds up to anything <b>is</b> ~ (whether절 주어 → 단수)','Remove them, <b>and</b> society would notice (명령문, and ~)'] },
 F:{ one:'모든 음식 선택에는 동물·환경·노동에 대한 가치관이 담겨 있다 → 우리는 음식 윤리에서 빠져나올 수 없다(There is no neutral plate) → "이 선택이 내가 옳다고 믿는 것에 대해 무엇을 말하나?"를 물어라.',
  who:['① 동물(채식 질문) — 공장식 축산의 고통 vs 인간은 잡식 동물·잘 기른 동물은 괜찮다 → 둘 다 가치관에 근거한 입장','② 환경(접시 위의 지구) — 소고기 > 닭고기 > 채소·곡물 (온실가스) / 지역 음식·식물성 단백질 vs 개인 선택은 아주 작은 일부, 산업 정책이 중요하다는 반론','③ 노동(식탁 위의 정의) — 음식 뒤의 저임금·이주 노동자 / 공정 무역 vs "순진하다"는 반론 → 양쪽 다 윤리적 주장','결론 — 생각 없이 먹는 것(on autopilot)도 "편리함 우선"이라는 선택'],
  key:['F1.3.2','F2.4.1','F2.4.2','F3.2.1','F4.3.1','F5.1.1','F5.1.4','F5.2.1','F5.3.1','F5.4.3'],
  gram:['<b>The moment</b> S V, S V (~하는 순간)','be used to + <b>명사</b>(익숙하다) vs used to + <b>V</b>(~하곤 했다)','<b>much</b> deeper — 비교급 강조 much/far/even/still (very ✗)','something + <b>형용사</b> (something more complicated)','<b>it</b> is wrong <b>to</b> cause ~ (가주어·진주어)','what I think is right (what + I think 삽입)','<b>Every</b> meal <b>is</b> ~ / asking the question <b>is</b> ~ (단수 동사)','<b>Whether</b> we acknowledge ~ <b>or</b> ignore ~ (A든 B든)'] },
 W:{ one:'(영화) 내성적인 관찰자 찰리가 패트릭·샘과 친구가 되며 상처를 마주하고 성장한다 — "We accept the love we think we deserve." (기사) 정신 질환을 과장·낭만화하지 않고 솔직하게 그려 10대들이 덜 외롭다고 느끼게 했다.',
  who:['제목: perks = 혜택, 이점 (= benefits) → "월플라워로 사는 것의 좋은 점" / wallflower ↔ social butterfly','학습지 1 — 익명의 친구에게 편지, 첫날(1,385일), 공작 수업 패트릭("Nothing"), 영어 앤더슨 선생님(페이퍼백 발명 작가 맞히면 쪽지 시험 면제 → cliffhanger 유래)','학습지 2 — 패트릭·샘(의붓남매), The Smiths "Asleep", 마이클의 죽음, 패트릭&브래드 비밀, "You\'re a wallflower", island of misfit toys','학습지 3 — 메리 엘리자베스(불교+펑크, 팬진 Punk Rocky), 앨리스, "We accept the love we think we deserve.", 시크릿 산타: 패트릭이 찰리의 산타(옷 → 작가는 멋진 정장)','학습지 4 — 형 크리스: "I\'m not picturing things anymore… I can just shut it off", 새해에 샘에게 데이트 신청 예정 / 소설: "I feel infinite."','학습지 5 (기사, 2022) — Serena Smith(14살), Safiyat Jibril(13살, 대학원생), Mimi Sameera(작가), Nura Shan(16살, 사서), Zara Afthab — finite까지가 범위'],
  key:['W1.4.4','W1.4.8','W2.6.12','W2.6.18','W3.3.6','W3.3.7','W3.4.10','W4.1.13','W4.2.5','W5.1.1','W5.2.5','W5.2.7','W5.3.6'],
  gram:['could have p.p.(~할 수 있었는데 안 했다) / must have p.p.(~했음이 틀림없다)','I wish he\'d(=had) left a note (I wish + 가정법 과거완료)','make / let + O + <b>동사원형</b> (make them know, Let me make) — to ✗','want + O + <b>to V</b> (I don\'t want you to do that)','make a copy <b>for</b> you (make/buy는 for, give/tell은 to)','look forward to + <b>명사·동명사</b> (to는 전치사)','had a play <b>put up</b> (have + O + p.p. 수동 관계)','ask <b>her</b> out (대명사는 동사와 부사 사이)','부정문 + <b>either</b> (it\'s not the film\'s entire premise either)','<b>, who</b> / <b>, which</b> 계속적 용법 — 콤마 뒤 that ✗'] },
};
var cramTab = 'A', cramHide = false;
function cramSent(ref){
  var m=ref.match(/^([A-Z])(\d+)\.(\d+)\.(\d+)$/); if(!m) return null;
  var P=PASSAGES[m[1]], s=P&&P.secs[m[2]-1], p=s&&s.ps[m[3]-1], x=p&&p.s[m[4]-1];
  return x ? {en:x[0], ko:x[2]||x[1], sec:s.t} : null;
}
function cramIdioms(id){
  var seen={}, out=[];
  PASSAGES[id].secs.forEach(function(s,si){ s.ps.forEach(function(p){ (p.ex||[]).forEach(function(e){
    var mine=e.charAt(0)==='@', parts=e.replace(/^@/,'').split('|'), en=parts[0], ko=parts[1]||'';
    if(en.indexOf(' ')<0 || /[.?!]$/.test(en) || en.split(' ').length>7 || /범위 밖/.test(ko)) return;
    var key=en.toLowerCase(); if(seen[key]) return; seen[key]=1;
    out.push({en:en, ko:ko, mine:mine, sec:si+1});
  }); }); });
  return out;
}
function cramCardHTML(){
  return '<div class="card cram-card"><h2>⚡ 시험 직전 요점 정리</h2><div class="muted">지문별 핵심 흐름 · 꼭 외울 문장 · 단골 문법 · 지문별 숙어 표 (뜻 가리고 외우기)</div>'
   +'<div class="row" style="margin-top:8px"><button class="btn" onclick="openCram()">⚡ 요점 정리 보기</button></div></div>';
}
function openCram(t){ busy('⚡ 요점 정리 여는 중…','', function(){ if(t) cramTab=t; view='cram'; render(); window.scrollTo(0,0); }); }
function cramSet(t){ cramTab=t; render(); window.scrollTo(0,0); }
function cramToggle(){ cramHide=!cramHide; document.querySelectorAll('.cram-tbl').forEach(function(t){ t.classList.toggle('hide', cramHide); }); var b=document.getElementById('cram-hide'); if(b) b.textContent = cramHide ? '👀 뜻 보이기' : '🙈 뜻 가리기'; }
function cramHTML(){
  var names={A:'A · Why Do We Work? (1)',B:'B · Why Do We Work? (2)',F:'F · Food',W:'W · 월플라워'};
  var h='<div class="card cram-head"><div class="row" style="justify-content:space-between"><h2 style="margin:0">⚡ 시험 직전 요점 정리</h2><button class="btn ghost" onclick="go(\'home\')">← 홈</button></div>'
   +'<div class="sub-tabs" style="margin-top:8px">'+['A','B','F','W'].map(function(k){ return '<button class="'+(cramTab===k?'on':'')+'" onclick="cramSet(\''+k+'\')">'+names[k]+'</button>'; }).join('')+'</div>'
   +'<div class="row" style="margin-top:8px"><button class="btn ghost" onclick="window.print()">🖨️ 이 지문 인쇄</button></div></div>';
  var C=CRAM[cramTab], P=PASSAGES[cramTab];
  h+='<div class="card cram-sec"><h3>🎯 한 줄 요약</h3><p class="cram-one">'+C.one+'</p>';
  if(P.teacher) h+='<p class="muted" style="margin:6px 0 0">선생님 정리 — 주제: <b>'+P.teacher.topic+'</b><br>'+P.teacher.idea+'</p>';
  h+='</div>';
  if(P.teacher){ h+='<div class="card cram-sec"><h3>🧭 선생님 정리본 흐름</h3><ol class="cram-flow">'+P.teacher.flow.map(function(f){ return '<li><b>'+f[0]+'</b> — '+f[1]+'</li>'; }).join('')+'</ol></div>'; }
  h+='<div class="card cram-sec"><h3>📌 핵심 내용 · 인물</h3><ul>'+C.who.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>'
   +'<div class="cram-secs">'+P.secs.map(function(s,i){ return '<div><b>'+(i+1)+'. '+s.t+'</b> <span class="muted">('+(s.tk||'')+')</span><br>'+(s.sk||'')+'</div>'; }).join('')+'</div></div>';
  h+='<div class="card cram-sec"><h3>⭐ 꼭 외울 문장</h3>'+C.key.map(function(r){ var x=cramSent(r); if(!x) return ''; return '<div class="cram-key"><div class="en">'+x.en+'</div><div class="ko">'+x.ko+'</div></div>'; }).join('')+'</div>';
  h+='<div class="card cram-sec"><h3>✏️ 단골 문법 포인트</h3><ul>'+C.gram.map(function(g){ return '<li>'+g+'</li>'; }).join('')+'</ul></div>';
  var I=cramIdioms(cramTab);
  h+='<div class="card cram-sec"><div class="row" style="justify-content:space-between"><h3 style="margin:0">📒 '+names[cramTab]+' 숙어 표 ('+I.length+'개)</h3><button class="btn ghost" id="cram-hide" onclick="cramToggle()">'+(cramHide?'👀 뜻 보이기':'🙈 뜻 가리기')+'</button></div>'
   +'<div class="muted" style="margin:4px 0 8px">✍️ = 쭈 필기에 있던 표현 · 뜻 가리기를 누르고 뜻 칸을 누르면 하나씩 확인돼요</div>'
   +'<table class="w cram-tbl'+(cramHide?' hide':'')+'"><tr><th>#</th><th>숙어·표현</th><th>뜻</th></tr>'
   +I.map(function(x,i){ return '<tr><td class="muted">'+(i+1)+'</td><td><b>'+x.en+'</b>'+(x.mine?' ✍️':'')+'</td><td class="cram-ko" onclick="this.classList.toggle(\'show\')"><span>'+x.ko+'</span></td></tr>'; }).join('')+'</table></div>';
  return h;
}
