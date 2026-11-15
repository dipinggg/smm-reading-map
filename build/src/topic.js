/* Topic page: menu, progress bar, title, animated tier map, and three tick lists.
   Tier 1 Primary = past-paper questions for this session. Tier 2 Books = syllabus-book pages.
   Tier 3 Current = recent sources. */
(function(){
"use strict";
var T=window.TOPIC, C=window.CATALOG, Q=window.PYQ, P=window.PYQ_PAPERS, S=window.SMM, esc=S.esc;
var mod=C.modules.filter(function(m){return m.id===T.module;})[0];
S.setTheme(T.module);

/* ---------- saved ticks ---------- */
var KEY="smm-rm-"+T.id;
var done=S.load(KEY), pyqDone=S.load(S.PYQ_KEY);

/* Ticks made on the old skim guide still count: a book reading whose pages were all
   ticked there shows as read. A tick or untick made here always wins (1 or 0). */
var SK=T.skim||[];
function pageNums(str){ var out=[]; String(str).replace(/(\d+)\s*[–-]\s*(\d+)|(\d+)/g,function(m,a,b,c){ if(c) out.push(+c); else for(var i=+a;i<=+b;i++) out.push(i); return m; }); return out; }
var PAGE={};
SK.forEach(function(B){ B.pages.forEach(function(pg){
  var parts=[]; pg.b.forEach(function(b,i){ if(b.a!=="skip") parts.push("skimb-"+B.key+"-"+pg.p+"-"+i); });
  PAGE["skim-"+B.key+"-"+pg.p]=parts;
}); });
var COVER={};
T.readings.forEach(function(r){
  if(r.tier!==1) return;
  var bk=T.books[r.book], B=(bk&&bk.skim)?SK.filter(function(x){return x.key===bk.skim;})[0]:null;
  if(!B) return;
  var want=pageNums(r.pages), keys=[];
  B.pages.forEach(function(pg){ if(pageNums(pg.pl||pg.p).some(function(n){return want.indexOf(n)>-1;})) keys.push("skim-"+B.key+"-"+pg.p); });
  if(keys.length) COVER[r.id]=keys;
});
function legacyRead(id){ var c=COVER[id]; return !!c && c.every(function(k){ return done[k] || (PAGE[k]||[]).every(function(x){return done[x];}); }); }
function isRead(r){ if(done[r.id]===1) return true; if(done[r.id]===0) return false; return legacyRead(r.id); }

/* ---------- the three tiers ---------- */
var primary=(Q[T.module]||[]).filter(function(q){ return q.s && q.s.indexOf(T.session)>-1; });
var books=T.readings.filter(function(r){return r.tier===1;});
var current=T.readings.filter(function(r){return r.tier===3;});
function pyqOn(q){ return !!pyqDone[q.id]; }
function counts(){
  var a=primary.filter(pyqOn).length, b=books.filter(isRead).length, c=current.filter(isRead).length;
  return {a:a,b:b,c:c,d:a+b+c,t:primary.length+books.length+current.length};
}

/* ---------- menu ---------- */
var withPages=[]; C.modules.forEach(function(m){ m.topics.forEach(function(t){ if(t.file) withPages.push(t); }); });
var here=withPages.map(function(t){return t.s;}).indexOf(T.session);
var prev=withPages[here-1], next=withPages[here+1];
var pills=[{label:"Index",href:"index.html"},{label:"M"+mod.n,href:mod.id+".html"},
  {label:"Map",href:"#map",ghost:true},{label:"Primary",href:"#primary",ghost:true},{label:"Books",href:"#books",ghost:true},{label:"Current",href:"#current",ghost:true}];
if(prev) pills.push({label:"‹ "+prev.s,href:prev.file});
if(next) pills.push({label:next.s+" ›",href:next.file});

/* ---------- rows ---------- */
function stAttr(r){ return ' data-st="'+(r.st||[]).join(" ")+'"'; }
function asked(q){ return q.asked.map(function(a){ return '<span class="chip">'+esc(P[a[0]])+' · Q'+esc(a[1])+' · <b>'+a[2]+'</b> marks</span>'; }).join(""); }
function pyqRow(q){
  var on=pyqOn(q);
  return '<li class="row'+(on?' on':'')+'" data-kind="pyq" data-id="'+esc(q.id)+'">'+S.tickBtn(on,"Done: "+q.t)+
    '<div class="rt"><b>'+esc(q.t)+'</b><div class="meta">'+asked(q)+'</div><div class="meta"><span class="readref">Read: '+esc(q.read)+'</span></div></div></li>';
}
function bookRows(){
  var order=[], by={};
  books.forEach(function(r){ if(!by[r.book]){ by[r.book]=[]; order.push(r.book); } by[r.book].push(r); });
  return order.map(function(k){
    var bk=T.books[k]||{short:k};
    return '<li class="booklab" aria-hidden="true">'+esc(bk.short)+'</li>'+by[k].map(function(r){
      var on=isRead(r);
      return '<li class="row'+(on?' on':'')+'" data-kind="book" data-id="'+esc(r.id)+'"'+stAttr(r)+'>'+S.tickBtn(on,"Read: "+r.title)+
        '<div class="rt"><b>'+esc(r.title)+'</b><div class="meta"><span class="chip">'+esc(r.where)+'</span></div></div><span class="pg">'+esc(r.pages)+'</span></li>';
    }).join("");
  }).join("");
}
function curRow(r){
  var on=isRead(r);
  var title=r.url?'<a class="srclink" href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.title)+'</a>':esc(r.title);
  return '<li class="row'+(on?' on':'')+'" data-kind="cur" data-id="'+esc(r.id)+'"'+stAttr(r)+'>'+S.tickBtn(on,"Read: "+r.title)+
    '<div class="rt"><b>'+title+'</b><div class="meta"><span class="readref">'+esc(r.src)+(r.date?' · '+esc(r.date):'')+'</span></div></div></li>';
}

/* ---------- tier map ---------- */
var W=680, CX=340, CY=340, R=200, RING=[96,142,292];
function stopFrac(id){
  var rs=books.concat(current).filter(function(r){ return (r.st||[]).indexOf(id)>-1; });
  if(!rs.length) return 0; return rs.filter(isRead).length/rs.length;
}
function pt(a,r){ var t=a*Math.PI/180; return [CX+r*Math.cos(t), CY+r*Math.sin(t)]; }
function f1(n){ return Math.round(n*10)/10; }
var ARC=2*Math.PI*31;
function mapSVG(){
  var n=T.stops.length, step=360/n, out=[];
  out.push('<svg class="tiermap" viewBox="0 0 '+W+' '+W+'" role="img" aria-label="Tier map for '+esc(T.title)+': '+n+' stops around the topic">');
  out.push('<defs><radialGradient id="cg" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" style="stop-color:var(--wash)"/><stop offset="1" stop-color="#FFC9D1"/></radialGradient>'+
    '<radialGradient id="tg" r="60%"><stop offset="0" stop-color="#FF6A7B" stop-opacity=".9"/><stop offset="1" stop-color="#FF6A7B" stop-opacity="0"/></radialGradient></defs>');
  RING.forEach(function(r,i){ out.push('<circle class="orbit o'+(i+1)+'" cx="'+CX+'" cy="'+CY+'" r="'+r+'"/>'); });
  out.push('<circle class="otrack" cx="'+CX+'" cy="'+CY+'" r="'+R+'"/>');
  out.push('<g class="comet c1"><circle cx="'+(CX+R)+'" cy="'+CY+'" r="9" fill="url(#tg)"/><circle cx="'+(CX+R)+'" cy="'+CY+'" r="3.2" class="ch"/></g>');
  out.push('<g class="comet c2"><circle cx="'+(CX+RING[2])+'" cy="'+CY+'" r="2.6" class="ch2"/></g>');
  T.stops.forEach(function(s,i){
    var a=-90+i*step, p0=pt(a,70), p1=pt(a,R-34), len=Math.round(R-104);
    out.push('<line class="spoke" style="--len:'+len+';transition-delay:'+(i*80)+'ms" x1="'+f1(p0[0])+'" y1="'+f1(p0[1])+'" x2="'+f1(p1[0])+'" y2="'+f1(p1[1])+'"/>');
  });
  out.push('<circle class="cpulse" cx="'+CX+'" cy="'+CY+'" r="66"/><circle class="cpulse p2" cx="'+CX+'" cy="'+CY+'" r="66"/>');
  out.push('<circle cx="'+CX+'" cy="'+CY+'" r="66" fill="url(#cg)"/>');
  var cw=T.centre||[T.title], cy0=CY-(cw.length-1)*15-4;
  cw.forEach(function(w,i){ out.push('<text class="cmid" x="'+CX+'" y="'+(cy0+i*30)+'" text-anchor="middle" dominant-baseline="middle">'+esc(w)+'</text>'); });
  out.push('<text class="csub" x="'+CX+'" y="'+(cy0+cw.length*30-2)+'" text-anchor="middle" dominant-baseline="middle">'+esc(T.session)+'</text>');
  T.stops.forEach(function(s,i){
    var a=-90+i*step, p=pt(a,R), x=f1(p[0]), y=f1(p[1]);
    var fr=stopFrac(s.id);
    var lp=pt(a,R+44), c=Math.cos(a*Math.PI/180), sn=Math.sin(a*Math.PI/180);
    var anchor=Math.abs(c)<0.3?"middle":(c>0?"start":"end");
    var lines=(s.short&&s.short.length)?s.short:[s.name];
    var k=lines.length-1, first=(sn<-0.3?-(k*1.15):(sn>0.3?0.75:-(k*0.575)+0.35));
    var lab=lines.map(function(l,j){ return '<tspan x="'+f1(lp[0])+'" dy="'+(j?1.15:Math.round(first*100)/100)+'em">'+esc(l)+'</tspan>'; }).join("");
    out.push('<g class="fl" style="animation-delay:'+(-i*1.1)+'s">'+
      '<g class="node" tabindex="0" role="button" data-stop="'+s.id+'" aria-label="Stop '+s.id+': '+esc(s.name)+'. Show its readings." style="transition-delay:'+(200+i*90)+'ms">'+
        '<circle class="arc-t" cx="'+x+'" cy="'+y+'" r="31"/>'+
        '<circle class="arc" cx="'+x+'" cy="'+y+'" r="31" transform="rotate(-90 '+x+' '+y+')" stroke-dasharray="'+f1(ARC)+'" stroke-dashoffset="'+f1(ARC*(1-fr))+'"/>'+
        '<circle class="dot" cx="'+x+'" cy="'+y+'" r="24"/>'+
        '<text class="n" x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central">'+s.id+'</text></g>'+
      '<g class="labg" style="transition-delay:'+(300+i*90)+'ms"><text class="lab" x="'+f1(lp[0])+'" y="'+f1(lp[1])+'" text-anchor="'+anchor+'">'+lab+'</text></g></g>');
  });
  [["#primary","1"],["#books","2"],["#current","3"]].forEach(function(t,i){
    var a=-90+step*(i+0.5)+(n%2?step/2:0), p=pt(a,RING[i]);
    out.push('<a href="'+t[0]+'" class="tb" aria-label="Tier '+t[1]+'"><circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="12"/><text x="'+f1(p[0])+'" y="'+f1(p[1])+'" text-anchor="middle" dominant-baseline="central">'+t[1]+'</text></a>');
  });
  out.push('</svg>');
  return out.join("");
}

/* ---------- page ---------- */
var app=document.getElementById("app");
app.innerHTML='<div class="page">'+S.top({pills:pills,progLabel:"Readings done on this topic"})+
 '<main>'+
 '<section class="hero wrap"><div class="kicker"><a href="'+mod.id+'.html">Module '+mod.n+'</a> · '+esc(T.session)+'</div><h1>'+esc(T.title)+'</h1></section>'+
 '<section class="sec wrap mapsec" id="map"><div class="shead"><h2>Tier map</h2><span class="tlabel">Tap a stop</span></div>'+
   '<div class="mapwrap">'+mapSVG()+'</div><nav class="legend" aria-label="Tiers"></nav></section>'+
 '<section class="sec wrap" id="primary"><div class="shead"><h2>Primary</h2><span class="tlabel">Tier 1 · From the question papers</span></div>'+
   (primary.length?'<ul class="rows">'+primary.map(pyqRow).join("")+'</ul>':'<p class="snote">Not asked in the last three papers. <a href="'+mod.id+'.html#primary">See the Module '+mod.n+' questions</a>.</p>')+'</section>'+
 '<section class="sec wrap" id="books"><div class="shead"><h2>Books</h2><span class="tlabel">Tier 2 · Syllabus books</span></div><ul class="rows">'+bookRows()+'</ul></section>'+
 (current.length?'<section class="sec wrap" id="current"><div class="shead"><h2>Current</h2><span class="tlabel">Tier 3 · Recent sources</span></div><ul class="rows">'+current.map(curRow).join("")+'</ul></section>':'')+
 '</main>'+
 S.footer(esc(T.session)+' · <span class="pink">'+esc(T.title)+'</span>',
   [{label:"Index",href:"index.html"},{label:"Module "+mod.n,href:mod.id+".html"}].concat(next?[{label:next.s+" ›",href:next.file}]:[]))+
 '</div>';

function legend(c){
  var L=app.querySelector(".legend"); if(!L) return;
  L.innerHTML=[["#primary","1 Primary",c.a,primary.length],["#books","2 Books",c.b,books.length],["#current","3 Current",c.c,current.length]]
    .filter(function(x){return x[3];}).map(function(x){ return '<a class="pill" href="'+x[0]+'">'+x[1]+' · '+x[2]+'/'+x[3]+'</a>'; }).join("");
}
function refresh(){
  var c=counts();
  S.setProg(app,c.d,c.t,"of this topic · "+c.d+" of "+c.t+" ticked");
  legend(c);
  app.querySelectorAll(".node").forEach(function(g){
    var fr=stopFrac(+g.getAttribute("data-stop")), arc=g.querySelector(".arc");
    arc.setAttribute("stroke-dashoffset",f1(ARC*(1-fr)));
  });
  S.save("smm-rm-sum-"+T.file,{d:c.d,t:c.t,p:c.t?Math.round(c.d*1000/c.t)/10:0});
}
refresh();
S.onReturn(function(){ done=S.load(KEY); pyqDone=S.load(S.PYQ_KEY);
  app.querySelectorAll(".row[data-id]").forEach(function(li){
    var k=li.getAttribute("data-kind"), id=li.getAttribute("data-id"), on;
    if(k==="pyq") on=!!pyqDone[id]; else on=isRead(T.readings.filter(function(r){return r.id===id;})[0]);
    li.classList.toggle("on",on); li.querySelector(".tick").setAttribute("aria-pressed",String(on));
  });
  refresh();
});

/* ticks */
app.addEventListener("click",function(e){
  var b=e.target.closest(".tick"); if(!b) return;
  var li=b.closest(".row"), k=li.getAttribute("data-kind"), id=li.getAttribute("data-id");
  var on=b.getAttribute("aria-pressed")!=="true";
  if(k==="pyq"){ pyqDone=S.load(S.PYQ_KEY); if(on) pyqDone[id]=1; else delete pyqDone[id]; S.save(S.PYQ_KEY,pyqDone); }
  else { done[id]=on?1:0; S.save(KEY,done); }
  b.setAttribute("aria-pressed",String(on)); li.classList.toggle("on",on);
  refresh();
});

/* map: tap a stop to light up its readings */
var timer;
function showStop(id){
  var rows=[].slice.call(app.querySelectorAll('.row[data-st]')).filter(function(li){ return li.getAttribute("data-st").split(" ").indexOf(String(id))>-1; });
  app.querySelectorAll(".row.hi,.node.flash").forEach(function(x){ x.classList.remove("hi","flash"); });
  var g=app.querySelector('.node[data-stop="'+id+'"]'); if(g) g.classList.add("flash");
  rows.forEach(function(li){ li.classList.add("hi"); });
  if(rows[0]) rows[0].scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
  clearTimeout(timer); timer=setTimeout(function(){ app.querySelectorAll(".row.hi,.node.flash").forEach(function(x){ x.classList.remove("hi","flash"); }); },3200);
}
app.querySelectorAll(".node").forEach(function(g){
  var id=+g.getAttribute("data-stop");
  g.addEventListener("click",function(){ showStop(id); });
  g.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); showStop(id); } });
});

/* map comes alive when it scrolls into view */
var wrap=app.querySelector(".mapwrap");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ wrap.classList.add("in"); io.disconnect(); } }); },{threshold:0.2});
  io.observe(wrap);
} else wrap.classList.add("in");
})();
