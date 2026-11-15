/* Index: menu, overall progress, the five modules, and the compulsory case-study question. */
(function(){
"use strict";
var C=window.CATALOG, Q=window.PYQ, P=window.PYQ_PAPERS, S=window.SMM, esc=S.esc;
S.setTheme("home");
function two(n){ return (n<10?"0":"")+n; }

function modRows(){
  return C.modules.map(function(m){
    var c=S.moduleCounts(m), pct=c.t?c.d*100/c.t:0, pages=m.topics.filter(function(t){return t.file;}).length;
    var nq=(Q[m.id]||[]).length;
    return '<li class="mod '+m.id+'"><a href="'+m.id+'.html"><span class="no">'+two(m.n)+'</span>'+
      '<span class="mi"><b>'+esc(m.title)+'</b><span class="mm">'+nq+' question topics · '+pages+' of '+m.topics.length+' session pages · '+Math.floor(pct)+'% done</span></span>'+
      '<span class="mtrack"><span class="track" aria-hidden="true"><i class="fill" style="width:'+Math.min(100,pct)+'%"></i></span></span>'+
      '<span class="arr" aria-hidden="true">→</span></a></li>';
  }).join("");
}
function caseRows(){
  var d=S.load(S.CASE_KEY);
  return Q.cases.map(function(q){ var on=!!d[q.id];
    return '<li class="row'+(on?' on':'')+'" data-id="'+esc(q.id)+'">'+S.tickBtn(on,"Done: "+q.t)+
      '<div class="rt"><b>'+esc(q.t)+'</b><div class="meta">'+q.asked.map(function(a){ return '<span class="chip">'+esc(P[a[0]])+' · Q'+esc(a[1])+' · <b>'+a[2]+'</b> marks</span>'; }).join("")+'</div></div></li>'; }).join("");
}

var app=document.getElementById("app");
function render(){
  app.innerHTML='<div class="page">'+S.top({pills:S.modPills("home").concat([{label:"Case study",href:"#cases",ghost:true}]),progLabel:"Whole course progress"})+
  '<main>'+
  '<section class="hero wrap"><div class="kicker">22MDM32 · VTU MBA</div>'+
    '<h1><span class="thin">Social Media Marketing</span>Reading <span class="pink">map</span></h1></section>'+
  '<section class="sec wrap" id="modules"><div class="shead"><h2>Modules</h2><span class="tlabel">Primary readings come from the last three papers</span></div><ul class="mods">'+modRows()+'</ul></section>'+
  '<section class="sec wrap cases" id="cases"><div class="shead"><h2>Case study</h2><span class="tlabel">Q.8 · compulsory · every paper</span></div><ul class="rows">'+caseRows()+'</ul></section>'+
  '</main>'+
  S.footer('Five modules · <span class="pink">forty sessions</span>',C.modules.map(function(m){ return {label:"M"+m.n,href:m.id+".html"}; }))+
  '</div>';
  var c=S.allCounts(); S.setProg(app,c.d,c.t,"of the course");
}
render();
S.onReturn(render);

app.addEventListener("click",function(e){
  var b=e.target.closest(".tick"); if(!b) return;
  var li=b.closest(".row"), id=li.getAttribute("data-id"), on=b.getAttribute("aria-pressed")!=="true", d=S.load(S.CASE_KEY);
  if(on) d[id]=1; else delete d[id]; S.save(S.CASE_KEY,d);
  b.setAttribute("aria-pressed",String(on)); li.classList.toggle("on",on);
  var c=S.allCounts(); S.setProg(app,c.d,c.t,"of the course");
});
})();
