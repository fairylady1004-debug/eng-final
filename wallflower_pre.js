// 월플라워 학습지 #1 첫 장 — Pre-Reading Activity (쭈 학습지 사진 기준)
PASSAGES.W.pre =
 '<div class="card" style="border:2px solid #8b5cf6"><h3>🌼 학습지 #1 Pre-Reading — 제목 뜻 & Wallflower vs Social Butterfly</h3>'
+'<ul style="margin:0;padding-left:20px;line-height:1.7">'
+'<li><b>The <u>Perks</u> of Being a Wallflower</b> — perks = 혜택, 이점, 복지 (= benefits) ✍️<br><span class="muted">→ "월플라워(조용한 관찰자)로 사는 것의 좋은 점"</span></li>'
+'<li><b>Wallflower</b> = wall + flower (벽에 붙어 있는 꽃)<br>a shy or quiet person who <b>prefers to stay in the background</b>, especially at parties or social events, <b>rather than joining in</b>.<br><span class="muted">파티·모임에서 끼어들기보다 뒤에 조용히 있는 걸 좋아하는 수줍은 사람</span></li>'
+'<li><b>Social Butterfly</b><br>a person who is very <b>sociable and outgoing</b>, and who easily talks to many different people, especially at social events.<br><span class="muted">사교적이고 외향적이며 모임에서 여러 사람과 쉽게 이야기하는 사람</span></li>'
+'<li>✍️ 쭈가 떠올린 wallflower: 겉은 조그맣지만 속은 단단하고 견고한 · 서브인 줄 알았던 주인공 · 건물 사이에 피어난 장미 · 묵묵하게 내 길을 가는 · 숫기 없는, 소심한, 고립된, <u>섬세한</u></li>'
+'</ul>'
+'<div style="margin-top:8px;font-weight:800">W / S 분류 (학습지 정답)</div>'
+'<table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:4px">'
+[
 ['prefers to listen rather than talk','W'],['easily starts conversations with strangers','S'],
 ['feels comfortable being the center of attention','S'],['watches quietly from the sidelines','W'],
 ['needs quiet, alone time to recharge','W'],['feels energized by parties and crowds','S'],
 ['thinks carefully before speaking','W'],['makes friends quickly in large groups','S'],
 ['notices small details other people miss','W'],['loves being in the spotlight','S']
].map(function(r,i){return '<tr><td style="padding:3px 6px;border-bottom:1px solid #8884">'+(i+1)+'. '+r[0]+'</td><td style="padding:3px 6px;border-bottom:1px solid #8884;font-weight:800;color:'+(r[1]==='W'?'#8b5cf6':'#f59e0b')+'">'+r[1]+'</td></tr>';}).join('')
+'</table>'
+'<div class="muted" style="margin-top:8px">✍️ 쭈 답 (Discussion): I\'m between W and S — closer to an extroverted person, but in a new situation I can\'t act like an S (when I entered the school). 예측: a wallflower lives in the background and makes others\' lives better.</div>'
+'</div>';

(function(){
 var ex = PASSAGES.W.secs[0].ps[0].ex;
 ex.unshift('@perks (= benefits)|혜택, 이점, 복지 (제목!)','@wallflower|파티에서 끼지 않고 뒤에 조용히 있는 수줍은 사람','@social butterfly|사교적이고 외향적인 사람 (wallflower의 반대)','stay in the background|뒤에 조용히 있다, 나서지 않다','sociable / outgoing|사교적인 / 외향적인','in the spotlight|주목을 받는');
})();

var WS_ITEMS=[
 ['prefers to listen rather than talk','W'],['easily starts conversations with strangers','S'],
 ['feels comfortable being the center of attention','S'],['watches quietly from the sidelines','W'],
 ['needs quiet, alone time to recharge','W'],['feels energized by parties and crowds','S'],
 ['thinks carefully before speaking','W'],['makes friends quickly in large groups','S'],
 ['notices small details other people miss','W'],['loves being in the spotlight','S']];
WS_ITEMS.forEach(function(r,i){
 QUESTIONS.push({id:'W-ws'+(i+1),p:'W',type:'fill',q:'[학습지 #1 W/S] "'+r[0]+'" — Wallflower(W)일까, Social Butterfly(S)일까?',opts:['W (Wallflower)','S (Social Butterfly)'],a:r[1]==='W'?'W (Wallflower)':'S (Social Butterfly)',exp:r[1]==='W'?'조용히 듣고·지켜보고·생각하는 쪽 → Wallflower (stay in the background).':'사교적·외향적으로 사람들 앞에 나서는 쪽 → Social Butterfly (sociable and outgoing).'});
});
QUESTIONS.push(
{id:'W-pr1',p:'W',type:'fill',q:'The Perks of Being a Wallflower 에서 perks 의 뜻은?',opts:['혜택, 이점 (= benefits)','고통, 상처','비밀, 수수께끼','규칙, 의무'],a:'혜택, 이점 (= benefits)',exp:'perks = benefits(혜택·이점). 학습지 Discussion 3번에도 "perks" (=benefits)라고 나와요.'},
{id:'W-pr2',p:'W',type:'fill',q:'a shy or quiet person who prefers to stay in the background, especially at parties or social events, rather than joining in — 이 사람은?',opts:['a wallflower','a social butterfly','a misfit toy','a brainiac'],a:'a wallflower',exp:'학습지 #1 정의: stay in the background ~ rather than joining in → wallflower.'},
{id:'W-pr3',p:'W',type:'fill',q:'a person who is very sociable and outgoing, and who easily talks to many different people — 이 사람은?',opts:['a social butterfly','a wallflower','a loser','a treasurer'],a:'a social butterfly',exp:'학습지 #1 정의: sociable and outgoing → social butterfly.'},
{id:'W-pr4',p:'W',type:'fill',q:'Scene 1: Dear Friend, I am writing to you because she said you l______ and understand ... (빈칸 ①)',ans:['listen'],exp:'listen and understand: 잘 들어 주고 이해하다.'},
{id:'W-pr5',p:'W',type:'fill',q:'Scene 1: Please don\'t try to f______ out who she is because then you might figure out who I am. (빈칸 ③)',ans:['figure'],exp:'figure out: 알아내다.'}
);
