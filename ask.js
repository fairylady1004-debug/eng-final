// ---------- ❓ 해석 SOS: 모르는 문장 바로 찾기 (무료, 지문 안에서 검색) ----------
var ASK_IDS = ['A','B','F','W'];
var askIndex = null;

function askNorm(s){
  return String(s||'').toLowerCase()
    .replace(/[’‘`]/g,"'").replace(/[“”]/g,'"')
    .replace(/^[a-z .()']+:\s*/,'')            // 대본 화자 이름(CHARLIE (V.O.):) 빼기
    .replace(/[^a-z0-9'가-힣\s-]/g,' ').replace(/\s+/g,' ').trim();
}
function askTokens(s){ return askNorm(s).split(' ').filter(function(w){ return w.length>0; }); }

function buildAskIndex(){
  askIndex=[];
  ASK_IDS.forEach(function(id){
    var P=PASSAGES[id]; if(!P) return;
    P.secs.forEach(function(s,si){
      s.ps.forEach(function(p,pi){
        p.s.forEach(function(x,k){
          askIndex.push({id:id, si:si+1, pi:pi+1, k:k+1, en:x[0], lit:x[1], free:x[2]||'', ex:p.ex||[], gr:p.gr||[],
            toks:askTokens(x[0]), kor:(x[1]+' '+(x[2]||'')).replace(/\s+/g,'')});
        });
      });
    });
  });
}

function askSearch(q){
  if(!askIndex) buildAskIndex();
  var isKor = /[가-힣]/.test(q) && !/[a-zA-Z]{3,}/.test(q);
  var res=[];
  if(isKor){
    var kq=q.replace(/\s+/g,'');
    var parts=q.split(/\s+/).filter(function(w){return w.length>=2;});
    askIndex.forEach(function(e){
      var sc = e.kor.indexOf(kq)>=0 ? 1 : (parts.length? parts.filter(function(w){return e.kor.indexOf(w)>=0;}).length/parts.length : 0);
      if(sc>=0.6) res.push({e:e, sc:sc});
    });
  } else {
    var qt=askTokens(q); if(!qt.length) return [];
    var qn=qt.join(' ');
    askIndex.forEach(function(e){
      var en=e.toks.join(' ');
      var sc;
      if(en.indexOf(qn)>=0) sc = 1 + qt.length/Math.max(e.toks.length,1);   // 그대로 들어 있으면 최우선
      else {
        var hit=0; qt.forEach(function(w){ if(e.toks.indexOf(w)>=0) hit++; });
        var bi=0, nb=qt.length-1;
        for(var i=0;i<nb;i++){ if((' '+en+' ').indexOf(' '+qt[i]+' '+qt[i+1]+' ')>=0) bi++; }
        sc = nb>0 ? 0.5*hit/qt.length + 0.5*bi/nb : hit/qt.length*0.9;   // 단어 + 이어지는 두 단어 순서까지 봄
      }
      if(sc>=0.55) res.push({e:e, sc:sc});
    });
  }
  res.sort(function(a,b){ return b.sc-a.sc || a.e.en.length-b.e.en.length; });
  return res.slice(0,3);
}

// 이 문장에 쓰인 표현·문법만 골라 보여 주기
function askPoints(e){
  var st=' '+e.toks.join(' ')+' ';
  function inSent(phrase){
    var t=askTokens(String(phrase).replace(/\(.*?\)/g,' ').replace(/[~…]|\.\.\./g,' ').replace(/\b(A|B|O|V|someone|something|one’s|one's)\b/g,' '));
    t=t.filter(function(w){ return w.length>1 || w==='a'; });
    if(!t.length) return false;
    var hit=t.filter(function(w){ return st.indexOf(' '+w+' ')>=0; }).length;
    return t.length===1 ? hit===1 : hit/t.length>=0.75;
  }
  var ex=e.ex.filter(function(x){ var k=x.replace(/^@/,'').split('|')[0]; return k.split('/').some(inSent); });
  var gr=e.gr.filter(function(g){ var k=g.replace(/^@/,'').split(':')[0]; return inSent(k); });
  return {ex:ex, gr:gr};
}

function askHL(en, q){
  var qt=askTokens(q).filter(function(w){ return w.length>2; });
  var h=escHTML(en);
  qt.forEach(function(w){ h=h.replace(new RegExp('\\b('+escRe(w)+')\\b','gi'),'<b class="hl">$1</b>'); });
  return h;
}

function askLoc(e){ return srcName(e.id)+' · '+e.si+'단락 · '+e.pi+'문단 · '+e.k+'번째 문장'; }

function askCardHTML(r, q, first){
  var e=r.e, pt=askPoints(e);
  var h='<div class="ask-res'+(first?' best':'')+'">'
   +'<div class="loc">📍 '+escHTML(askLoc(e))+'</div>'
   +'<div class="en">'+askHL(e.en,q)+'</div>';
  if(e.free){
    h+='<div class="tr lit"><span class="tg">직역</span>'+escHTML(e.lit)+'</div>'
      +'<div class="tr free"><span class="tg">의역</span>'+escHTML(e.free)+'</div>';
  } else h+='<div class="tr lit"><span class="tg">해석</span>'+escHTML(e.lit)+'</div>';
  if(pt.ex.length||pt.gr.length){
    h+='<div class="ask-pt">';
    if(pt.gr.length) h+='<div><b>📐 문법 포인트</b><ul>'+pt.gr.map(function(g){ return '<li>'+(g[0]==='@'?'✍️ ':'')+escHTML(g.replace(/^@/,''))+'</li>'; }).join('')+'</ul></div>';
    if(pt.ex.length) h+='<div><b>🔤 표현</b><ul>'+pt.ex.map(function(x){ var a=x.replace(/^@/,'').split('|'); return '<li>'+(x[0]==='@'?'✍️ ':'')+'<b>'+escHTML(a[0])+'</b> : '+escHTML(a[1]||'')+'</li>'; }).join('')+'</ul></div>';
    h+='</div>';
  }
  h+='<button class="btn ask-go" onclick="askGo(\''+e.id+'\','+e.si+','+e.pi+','+e.k+')">📖 지문에서 이 문장 보기 →</button></div>';
  return h;
}

function openAsk(){
  document.getElementById('ask').classList.add('show');
  askRecentHTML();
  setTimeout(function(){ document.getElementById('ask-q').focus(); },50);
}
function closeAsk(){ document.getElementById('ask').classList.remove('show'); }

function doAsk(){
  var q=document.getElementById('ask-q').value.trim();
  var out=document.getElementById('ask-out');
  if(!q){ toast('모르는 문장(또는 그 문장의 단어 몇 개)을 넣어 주세요', true); return; }
  busy('🔎 문장 찾는 중…','지문 4개에서 찾고 있어요', function(){
    var rs=askSearch(q);
    if(!rs.length){
      out.innerHTML='<div class="ask-none">😥 지문에서 이 문장을 못 찾았어요.<br>· 철자를 한 번 확인하거나<br>· 문장 중간의 <b>단어 3~4개</b>만 넣어 보세요. (예: <i>blame these types of media</i>)<br>· 우리말 해석 일부로 찾아도 돼요.</div>';
      return;
    }
    var h='';
    if(rs.length>1 && rs[0].sc<1) h+='<div class="muted" style="margin-bottom:6px">비슷한 문장 '+rs.length+'개를 찾았어요. 맞는 걸 골라 보세요.</div>';
    h+=rs.map(function(r,i){ return askCardHTML(r,q,i===0); }).join('');
    out.innerHTML=h;
    out.scrollTop=0;
    var e=rs[0].e, key=e.id+'|'+e.si+'|'+e.pi+'|'+e.k;
    store.askRecent=(store.askRecent||[]).filter(function(x){ return x!==key; });
    store.askRecent.unshift(key); store.askRecent=store.askRecent.slice(0,8); save();
  });
}

function askRecentHTML(){
  var box=document.getElementById('ask-recent');
  var list=(store.askRecent||[]);
  if(!askIndex) buildAskIndex();
  if(!list.length){ box.innerHTML=''; return; }
  box.innerHTML='<div class="muted" style="margin:8px 0 4px">🕘 최근에 물어본 문장 (다시 누르면 바로 보여요)</div>'
   +list.map(function(key){
     var a=key.split('|'), e=askIndex.filter(function(x){ return x.id===a[0]&&x.si==a[1]&&x.pi==a[2]&&x.k==a[3]; })[0];
     if(!e) return '';
     var short=e.en.length>60? e.en.slice(0,60)+'…' : e.en;
     return '<button class="ask-rc" onclick="askShow(\''+key+'\')">'+escHTML(short)+'</button>';
   }).join('');
}
function askShow(key){
  var a=key.split('|'), e=askIndex.filter(function(x){ return x.id===a[0]&&x.si==a[1]&&x.pi==a[2]&&x.k==a[3]; })[0];
  if(!e) return;
  document.getElementById('ask-q').value=e.en.replace(/^[A-Z .()’']+:\s*/,'');
  doAsk();
}

function askGo(id, si, pi, k){
  closeAsk();
  busy('📖 그 문장이 있는 곳으로 가는 중…', srcName(id)+' · '+si+'단락 '+pi+'문단', function(){
    view='passage'; curP=id; ptab='tr'; render();
  });
  setTimeout(function(){
    var el=document.getElementById('s-'+id+'-'+si+'-'+pi+'-'+k);
    if(!el) return;
    var y=el.getBoundingClientRect().top+window.pageYOffset-90;
    window.scrollTo({top:y, behavior:'smooth'});
    el.classList.add('flash'); setTimeout(function(){ el.classList.remove('flash'); }, 3200);
  }, 650);
}

document.addEventListener('keydown', function(ev){
  if(ev.key==='Escape') closeAsk();
  if(ev.key==='Enter' && ev.target && ev.target.id==='ask-q' && !ev.shiftKey){ ev.preventDefault(); doAsk(); }
});
