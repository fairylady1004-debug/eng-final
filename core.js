// 화면과 무관한 계산 함수들 (지문 발췌, 밑줄·빈칸 만들기, 문장 삽입 위치 등)
var CIRC = ['①','②','③','④','⑤','⑥','⑦','⑧'];
var LBL = ['(A)','(B)','(C)','(D)'];

function parseRef(ref){
  var m = /^([A-Z])(\d+)\.(\d+)(?::(\d+)(?:-(\d+))?)?$/.exec(ref);
  if(!m) throw new Error('bad ref '+ref);
  var P = PASSAGES[m[1]]; if(!P) throw new Error('no passage '+ref);
  var sec = P.secs[+m[2]-1]; if(!sec) throw new Error('no section '+ref);
  var para = sec.ps[+m[3]-1]; if(!para) throw new Error('no paragraph '+ref);
  var from = m[4]? +m[4] : 1, to = m[5]? +m[5] : (m[4]? +m[4] : para.s.length);
  if(from<1 || to>para.s.length || from>to) throw new Error('bad sentence range '+ref);
  return {P:P, si:+m[2], pi:+m[3], para:para, from:from, to:to};
}
function refSentences(ref){ var r=parseRef(ref); return r.para.s.slice(r.from-1, r.to).map(function(x){return x[0];}); }
function refText(ref){ var r=parseRef(ref); return refSentences(ref).join(r.P.secs[r.si-1].dialog? '\n' : ' '); }
function refLabel(ref){ var r=parseRef(ref); return r.si+'단락 '+r.pi+'문단' + (r.from!==1||r.to!==r.para.s.length ? ' '+r.from+(r.to!==r.from?'~'+r.to:'')+'문장':''); }

function escRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function escHTML(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// 원문 텍스트에서 앞에서부터 차례로 찾아 바꾸기 (단어 경계 기준)
function applyMarks(text, marks){
  var pos=0, last=0, out='', missing=[];
  marks.forEach(function(m){
    var re = new RegExp('(^|[^A-Za-z])('+escRe(m.find)+')(?![A-Za-z])','g');
    re.lastIndex = pos;
    var r = re.exec(text);
    if(!r){ missing.push(m.find); return; }
    var start = r.index + r[1].length;
    out += escHTML(text.slice(last,start)) + m.html;
    last = start + m.find.length; pos = last;
  });
  out += escHTML(text.slice(last));
  return {html:out, missing:missing};
}

function srcParagraphs(q){ return (q.src||[]).map(refText); }

// 문제에 보여 줄 지문 HTML 만들기
function buildExcerpt(q){
  var paras = srcParagraphs(q);
  var text = paras.join('\n\n');
  var res = {html:'', missing:[]};
  if(q.type==='blank'){
    var bl = Array.isArray(q.blank)? q.blank : [q.blank];
    if(q.all){
      var re = new RegExp('(^|[^A-Za-z])('+escRe(bl[0])+')(?![A-Za-z])','gi');
      var found=false;
      var t2 = text.replace(re, function(_,a){ found=true; return a+'\u0001'; });
      if(!found) res.missing.push(bl[0]);
      res.html = escHTML(t2).replace(/\u0001/g,'<span class="blank">________</span>');
    } else {
      var marks = bl.map(function(b,i){ return {find:b, html:'<span class="blank">'+(bl.length>1?LBL[i]+' ':'')+'________</span>'}; });
      res = applyMarks(text, marks);
    }
  } else if(q.type==='vocab' || q.type==='grammar'){
    var mk = q.marks.map(function(w,i){ var shown = (i===q.wrong)? q.as : w; return {find:w, html:'<u class="mk">'+CIRC[i]+' '+escHTML(shown)+'</u>'}; });
    res = applyMarks(text, mk);
  } else if(q.ul){
    res = applyMarks(text, [{find:q.ul, html:'<u class="mk">'+escHTML(q.ul)+'</u>'}]);
  } else {
    res.html = escHTML(text);
  }
  res.html = '<p>'+res.html.split('\n\n').join('</p><p>').replace(/\n/g,'<br>')+'</p>';
  return res;
}

// 문장 삽입: 빼낸 문장 / 남은 문장 + 번호 위치
function buildInsert(q){
  var flat=[], paraIdx=[];
  q.src.forEach(function(ref,pi){ refSentences(ref).forEach(function(s){ flat.push(s); paraIdx.push(pi); }); });
  var rem = refSentences(q.remove)[0];
  var ri = flat.indexOf(rem);
  if(ri<0) throw new Error('remove sentence not in src '+q.id);
  var rest = flat.slice(0,ri).concat(flat.slice(ri+1));
  var restPara = paraIdx.slice(0,ri).concat(paraIdx.slice(ri+1));
  var answer = q.slots.indexOf(ri);
  var html='<p>';
  for(var i=0;i<=rest.length;i++){
    var k = q.slots.indexOf(i);
    if(i>0 && i<rest.length && restPara[i]!==restPara[i-1]) html+='</p><p>';
    if(k>=0) html += '<b class="slot">( '+CIRC[k]+' )</b> ';
    if(i<rest.length) html += escHTML(rest[i])+' ';
  }
  html+='</p>';
  return {given:rem, html:html, answer:answer};
}

function buildOrder(q){
  return {given:refText(q.given), parts:q.parts.map(refText)};
}

// 정답 번호(0부터)
function answerIndex(q){
  if(q.type==='vocab'||q.type==='grammar'){ return q.legacy? q.a : q.wrong; }
  if(q.type==='insert') return buildInsert(q).answer;
  return q.a;
}
function optionList(q){
  if(q.type==='order') return ORDER_OPTS;
  if((q.type==='vocab'||q.type==='grammar') && !q.legacy) return q.marks.map(function(w,i){ return CIRC[i]+' '+(i===q.wrong? q.as : w); });
  if(q.type==='insert') return q.slots.map(function(_,i){ return CIRC[i]; });
  return q.opts;
}
function normAns(s){ return String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/,/g,' ').replace(/\s+/g,' ').trim(); }

if(typeof module!=='undefined') module.exports = {parseRef:parseRef, buildExcerpt:buildExcerpt, buildInsert:buildInsert, buildOrder:buildOrder, answerIndex:answerIndex, optionList:optionList};
