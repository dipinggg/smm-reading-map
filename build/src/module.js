/* Module start page: menu, progress bar, the module's past-paper questions to tick off,
   and its sessions (pages show how far you have read; the rest get a "covered" tick). */
(function(){
"use strict";
var C=window.CATALOG, Q=window.PYQ, P=window.PYQ_PAPERS, S=window.SMM, esc=S.esc;
var m=C.modules.filter(function(x){return x.id===window.MODPAGE;})[0];
S.setTheme(m.id);
var qs=Q[m.id]||[];
var idx=C.modules.indexOf(m), nextM=C.modules[idx+1], prevM=C.modules[idx-1];

function two(n){ return (n<10?"0":"")+n; }
function asked(q){ return q.asked.map(function(a){ return '<span class="chip">'+esc(P[a[0]])+' · Q'+esc(a[1])+' · <b>'+a[2]+'</b> marks</span>'; }).join(""); }
function sessLinks(q){
  return (q.s||[]).map(function(s){ var h=S.sessionHref(s); return h?'<a href="'+h+'">'+esc(s)+' ›</a>':esc(s); }).join(" · ");
}
function pyqRows(){
  var d=S.load(S.PYQ_KEY);
  return qs.map(function(q){ var on=!!d[q.id];
    return '<li class="row'+(on?' on':'')+'" data-kind="pyq" data-id="'+esc(q.id)+'">'+S.tickBtn(on,"Done: "+q.t)+
      '<div class="rt"><b>'+esc(q.t)+'</b><div class="meta">'+asked(q)+'</div>'+
      '<div class="meta"><span class="readref">'+sessLinks(q)+' · Read: '+esc(q.read)+'</span></div></div></li>'; }).join("");
}
var RC=2*Math.PI*9;
function ring(fr){ return '<svg class="ring" viewBox="0 0 22 22" aria-hidden="true"><circle class="rtrk" cx="11" cy="11" r="9"/><circle class="rfill" cx="11" cy="11" r="9" stroke-dasharray="'+RC.toFixed(1)+'" stroke-dashoffset="'+(RC*(1-fr)).toFixed(1)+'"/></svg>'; }
function sessRows(){
  var cov=S.load(S.COV_KEY);
  return m.topics.map(function(t){
    if(t.file){
      var fr=S.sessionFrac(t), pct=Math.floor(fr*100);
      return '<li class="row" data-s="'+esc(t.s)+'">'+ring(fr)+'<span class="snum">'+esc(t.s)+'</span>'+
        '<div class="rt"><a class="rowlink" href="'+esc(t.file)+'"><b>'+esc(t.title)+'</b></a></div><span class="pct">'+pct+'%</span></li>';
    }
    var on=!!cov[t.s];
    return '<li class="row'+(on?' on':'')+'" data-kind="cov" data-id="'+esc(t.s)+'">'+S.tickBtn(on,"Covered: "+t.title)+'<span class="snum">'+esc(t.s)+'</span>'+
      '<div class="rt"><b>'+esc(t.title)+'</b></div><span class="pct soon">No page yet</span></li>';
  }).join("");
}

var app=document.getElementById("app");
function render(){
  app.innerHTML='<div class="page">'+S.top({pills:S.modPills(m.id).concat([{label:"Primary",href:"#primary",ghost:true},{label:"Sessions",href:"#sessions",ghost:true}]),progLabel:"Module "+m.n+" progress"})+
  '<main>'+
  '<section class="hero wrap"><div class="kicker">'+m.hours+' hours · '+esc(m.topics[0].s)+'–'+esc(m.topics[m.topics.length-1].s)+'</div>'+
    '<h1><span class="thin">Module '+two(m.n)+'</span>'+esc(m.title)+'</h1></section>'+
  '<section class="sec wrap" id="primary"><div class="shead"><h2>Primary</h2><span class="tlabel">From the question papers · '+qs.length+' topics</span></div>'+
    (qs.length?'<ul class="rows">'+pyqRows()+'</ul>':'<p class="snote">No questions from this module in the last three papers.</p>')+'</section>'+
  '<section class="sec wrap" id="sessions"><div class="shead"><h2>Sessions</h2><span class="tlabel">In teaching order</span></div><ul class="rows">'+sessRows()+'</ul></section>'+
  '</main>'+
  S.footer('Module '+m.n+' · <span class="pink">'+esc(m.title)+'</span>',
    [{label:"Index",href:"index.html"}].concat(prevM?[{label:"‹ M"+prevM.n,href:prevM.id+".html"}]:[]).concat(nextM?[{label:"M"+nextM.n+" ›",href:nextM.id+".html"}]:[]))+
  '</div>';
  prog();
}
function prog(){ var c=S.moduleCounts(m); S.setProg(app,c.d,c.t,"of Module "+m.n); }
render();
S.onReturn(render);

app.addEventListener("click",function(e){
  var b=e.target.closest(".tick"); if(!b) return;
  var li=b.closest(".row"), k=li.getAttribute("data-kind"), id=li.getAttribute("data-id");
  var on=b.getAttribute("aria-pressed")!=="true", key=k==="pyq"?S.PYQ_KEY:S.COV_KEY, d=S.load(key);
  if(on) d[id]=1; else delete d[id]; S.save(key,d);
  b.setAttribute("aria-pressed",String(on)); li.classList.toggle("on",on);
  prog();
});
})();
