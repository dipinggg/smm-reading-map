/* Shared bits for every page: storage, the top menu, the progress bar, tick buttons, the footer. */
(function(){
"use strict";
var C=window.CATALOG;
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function load(k){ try{ return JSON.parse(localStorage.getItem(k)||"null")||{}; }catch(e){ return {}; } }
function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

var PYQ_KEY="smm-rm-pyq", COV_KEY="smm-rm-cov", CASE_KEY="smm-rm-case";
function summary(file){ var p=null; try{ p=JSON.parse(localStorage.getItem("smm-rm-sum-"+file)||"null"); }catch(e){} return p; }
/* how far a session is: 0..1. Sessions with a page use what that page saved; others use the "covered" tick. */
function sessionFrac(t){
  if(t.file){ var p=summary(t.file); if(!p||!p.t) return 0; return Math.min(1,(p.p!=null?p.p:p.d*100/p.t)/100); }
  return load(COV_KEY)[t.s]?1:0;
}
function moduleCounts(m){
  var pyq=(window.PYQ[m.id]||[]), pd=load(PYQ_KEY);
  var d=pyq.filter(function(q){return pd[q.id];}).length;
  var s=m.topics.reduce(function(a,t){return a+sessionFrac(t);},0);
  return {d:d+s, t:pyq.length+m.topics.length};
}
function allCounts(){
  var d=0,t=0; C.modules.forEach(function(m){ var c=moduleCounts(m); d+=c.d; t+=c.t; });
  var cs=window.PYQ.cases, cd=load(CASE_KEY);
  d+=cs.filter(function(q){return cd[q.id];}).length; t+=cs.length;
  return {d:d,t:t};
}
function modOf(s){ for(var i=0;i<C.modules.length;i++){ var m=C.modules[i]; if(m.topics.some(function(t){return t.s===s;})) return m; } return null; }
function sessionHref(s){ var m=modOf(s); if(!m) return null; var t=m.topics.filter(function(x){return x.s===s;})[0]; return t.file||null; }

var CHECK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.4 4.9 9.2 10 3"/></svg>';
function tickBtn(on,label){ return '<button type="button" class="tick" aria-pressed="'+(on?"true":"false")+'" aria-label="'+esc(label)+'">'+CHECK+'</button>'; }

/* top menu: brand, pills, then the progress bar */
function top(o){
  var pills=o.pills.map(function(p){ return '<a class="pill'+(p.now?' now':'')+(p.ghost?' ghost':'')+'" href="'+esc(p.href)+'">'+esc(p.label)+'</a>'; }).join("");
  return '<header class="top"><div class="wrap"><div class="bar"><a class="mark" href="index.html">SMM <b>Reading Map</b></a><nav class="pills" aria-label="Menu">'+pills+'</nav></div>'+
    '<div class="prog"><span class="track" role="progressbar" aria-label="'+esc(o.progLabel)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i class="fill"></i></span><span class="pnum"></span></div></div></header>';
}
function setProg(root,d,t,word){
  var pct=t?d*100/t:0, shown=(pct>0&&pct<1)?"<1":Math.floor(pct);
  var f=root.querySelector(".fill"); if(f) f.style.width=Math.min(100,pct)+"%";
  var b=root.querySelector(".track"); if(b) b.setAttribute("aria-valuenow",String(Math.round(pct)));
  var n=root.querySelector(".pnum"); if(n) n.innerHTML='<b>'+shown+'%</b> '+esc(word||"done");
}
function modPills(now){
  return [{label:"Index",href:"index.html",now:now==="home"}].concat(C.modules.map(function(m){ return {label:"M"+m.n,href:m.id+".html",now:now===m.id}; }));
}
function footer(line,links){
  return '<footer class="end"><div class="wrap"><span class="eline">'+line+'</span><nav>'+
    links.map(function(l){return '<a href="'+esc(l.href)+'">'+esc(l.label)+'</a>';}).join("")+
    '</nav><span class="fine">Ticks are saved in this browser only.</span></div></footer>';
}
function setTheme(cls){ document.documentElement.classList.add(cls); }
/* refresh numbers when coming back to a page from the browser's back button */
function onReturn(fn){ window.addEventListener("pageshow",function(e){ if(e.persisted) fn(); }); window.addEventListener("storage",fn); }

window.SMM={esc:esc,load:load,save:save,PYQ_KEY:PYQ_KEY,COV_KEY:COV_KEY,CASE_KEY:CASE_KEY,summary:summary,
  sessionFrac:sessionFrac,moduleCounts:moduleCounts,allCounts:allCounts,modOf:modOf,sessionHref:sessionHref,
  tickBtn:tickBtn,top:top,setProg:setProg,modPills:modPills,footer:footer,setTheme:setTheme,onReturn:onReturn};
})();
