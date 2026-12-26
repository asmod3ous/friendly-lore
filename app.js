/* Epic Seven lore compendium — reads window.LORE (data/lore.js, same content as data/lore.json). */
{
const DB = window.LORE;
const COL = {cos:"#8d7bd6",e1:"#b48a3c",e5:"#e0663a",e6:"#c9a227",ep1:"#4fa3d9",ep2:"#8a5cd6",ep3:"#3fb6d4",ep4:"#3fae74",ep5:"#b2486a",ep6:"#d14f8f",fut:"#9aa3b5",ref:"#9aa3b5"};
const GROUPS = [["all"],["cos","Cosmos","Cosmos"],["e1","1ª Era","1st Era"],["e5","5ª Era","5th Era"],["e6","6ª Era","6th Era"],["ep1","Ep. 1"],["ep2","Ep. 2"],["ep3","Ep. 3"],["ep4","Ep. 4"],["ep5","Ep. 5"],["ep6","Ep. 6"],["fut","Futuro","Future"]];
const UI = {
 es:{intro:"Todo el compendio en una base de datos JSON bilingüe: eras, episodios y capítulos completos, anexos de personajes, historias ocultas, glosario y variantes. Actualizado con la Parte 2 del Episodio 6.",
  q:"Buscar personaje, lugar, capítulo…",tabs:{timeline:"Línea de tiempo",calendar:"Calendario",characters:"Personajes",glossary:"Glosario",variants:"Variantes",about:"Acerca de"},
  all:"Todo",chr:"Cronología interna",rel:"Orden de publicación",hidden:"Mostrar historias ocultas",expand:"Abrir todo",collapse:"Cerrar todo",
  pub:"Publicado",place:"Escenario",annex:"Anexo de personajes",ch:"Capítulo",o:"oficial",f:"foros",new:"NUEVO",
  none:"Nada coincide con la búsqueda.",summary:"Cronología resumida",chars:n=>`${n} personajes en los anexos`,appears:"Aparece en",
  nh:"Ya disponible: Episodio 6, Parte 2 «Apocalipsis de Ceniza»",np:"Capítulos 5–9, desde el 10–11/12/2026. Nil ya es jugable (18/12). Los resúmenes de todos los capítulos y el epílogo están ocultos para no arruinarte nada: actívalos con «Mostrar spoilers» cuando la hayas jugado.",go:"Ver Parte 2",
  spoil:"Mostrar spoilers",spo:"Spoiler · toca para ver",cal:{all:"Todo",year:"Año",month:"Mes",ongoing:"En curso",days:"d",open:"Abrir en la línea de tiempo",note:"Barras: desde el estreno de cada arco hasta el siguiente. Toca una barra para abrirla."},
  foot:"Proyecto de fans sin relación con Smilegate. Base de datos: data/lore.json. Los textos marcados «foros» son resúmenes de fans del día del estreno y pueden contener errores.",
  dbh:"La base de datos",dbp:"Todo el contenido está en data/lore.json (y una copia en data/lore.js para abrir la página sin servidor). Cada texto tiene sus campos es y en; los añadidos posteriores al PDF llevan new:true y src (\"o\" oficial, \"f\" foros).",srcs:"Fuentes de los añadidos de diciembre"},
 en:{intro:"The whole compendium as a bilingual JSON database: eras, episodes and full chapters, character annexes, hidden stories, glossary and variants. Updated with Episode 6 Part 2.",
  q:"Search a character, place, chapter…",tabs:{timeline:"Timeline",calendar:"Calendar",characters:"Characters",glossary:"Glossary",variants:"Variants",about:"About"},
  all:"All",chr:"In-world chronology",rel:"Release order",hidden:"Show hidden stories",expand:"Expand all",collapse:"Collapse all",
  pub:"Released",place:"Setting",annex:"Character annex",ch:"Chapter",o:"official",f:"forums",new:"NEW",
  none:"Nothing matches your search.",summary:"Timeline at a glance",chars:n=>`${n} characters in the annexes`,appears:"Appears in",
  nh:"Now available: Episode 6, Part 2 “Ashen Apocalypse”",np:"Chapters 5–9, out since 10–11 Dec 2026. Nil is now playable (18 Dec). Summaries of every chapter and the epilogue are hidden so nothing gets spoiled: turn on “Show spoilers” once you've played it.",go:"Go to Part 2",
  spoil:"Show spoilers",spo:"Spoiler · tap to reveal",cal:{all:"All",year:"Year",month:"Month",ongoing:"Ongoing",days:"d",open:"Open in the timeline",note:"Bars run from each arc's release to the next one. Tap a bar to open it."},
  foot:"Fan project, not affiliated with Smilegate. Database: data/lore.json. Text tagged “forums” comes from launch-day fan summaries and may contain mistakes.",
  dbh:"The database",dbp:"All content lives in data/lore.json (with a copy in data/lore.js so the page opens without a server). Every text has es and en fields; additions made after the PDF carry new:true and src (\"o\" official, \"f\" forums).",srcs:"Sources for the December additions"}};

const S = {lang:"es",order:"chr",group:"all",q:"",hidden:true,spoil:false,zoom:"month",open:new Set(["ep6b"])};
try{Object.assign(S,JSON.parse(localStorage.getItem("e7db")||"{}"));S.open=new Set(S.open||["ep6b"])}catch(e){}
const save=()=>{try{localStorage.setItem("e7db",JSON.stringify({lang:S.lang,order:S.order,hidden:S.hidden,spoil:S.spoil,zoom:S.zoom}))}catch(e){}};

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L=o=>o?(o[S.lang]??o.es??""):"";
const rx=()=>S.q?new RegExp(S.q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"):null;
const hl=t=>{t=esc(t);const r=rx();return r?t.replace(new RegExp(esc(S.q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>`<mark>${m}</mark>`):t};
const fold=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const hit=t=>!S.q||fold(t).includes(fold(S.q));
const tag=b=>(b.src?`<span class="src ${b.src}">${UI[S.lang][b.src]}</span>`:"");
const arcs=DB.arcs, byId=Object.fromEntries(arcs.map(a=>[a.id,a]));

const vis=b=>S.spoil||!b.spoiler;
function secText(s){return [s.title.es,s.title.en,...s.annex.flatMap(r=>[r.name.es,r.desc.es,r.desc.en]),...s.blocks.filter(vis).flatMap(b=>[b.text.es,b.text.en])].join(" ")}
function arcText(a){return [a.title.es,a.title.en,a.place.es,a.place.en,...a.intro.filter(vis).flatMap(b=>[b.text.es,b.text.en]),...a.sections.map(secText)].join(" ")}
const txt=b=>b.spoiler&&!S.spoil?`<span class="spo" role="button" tabindex="0" title="${UI[S.lang].spo}"><span>${esc(L(b.text))}</span></span>`:hl(L(b.text));

function blocks(list){
 let h="",ul=false;
 for(const b of list){
  if(b.type==="para"){if(ul){h+="</ul>";ul=false}h+=`<p class="${b.hidden?"hid":""}">${txt(b)}${tag(b)}</p>`}
  else{if(!ul){h+='<ul class="bl">';ul=true}h+=`<li class="${b.type==="sub"?"subi":""} ${b.hidden?"hid":""}">${txt(b)}${tag(b)}</li>`}
 }
 return h+(ul?"</ul>":"");
}
function section(a,s){
 const u=UI[S.lang], open=S.q&&hit(secText(s));
 const ann=s.annex.length?`<div class="annex"><h4>${u.annex}</h4><dl>${s.annex.map(r=>`<dt>${hl(L(r.name))}</dt><dd>${hl(L(r.desc))}</dd>`).join("")}</dl></div>`:"";
 const title=L(s.title);
 if(!title&&!s.num) return `<div class="sbody">${ann}${blocks(s.blocks)}</div>`;
 return `<details class="sec" id="${s.id}"${open||s.num===null&&!S.q?" open":""}>
<summary class="${s.num?"":"nonum"}">${s.num?`<span class="n">${esc(s.num)}</span>`:""}<h3>${hl(title)}${s.title.ko?` <i>${esc(s.title.ko)}</i>`:""}${s.new?` <span class="new">${u.new}</span>`:""}</h3><span class="tog" aria-hidden="true">+</span></summary>
<div class="sbody">${ann}${blocks(s.blocks)}</div></details>`;
}
function arcCard(a){
 const u=UI[S.lang],open=S.open.has(a.id)||!!S.q;
 return `<article class="arc" style="--c:${COL[a.group]}"><details id="arc-${a.id}" data-id="${a.id}"${open?" open":""}>
<summary><div><h2>${hl(L(a.title))}${a.new?` <span class="new">${u.new}</span>`:""}</h2>
<div class="sub">${a.date.es?`${u.pub}: ${esc(L(a.date))}`:""}${a.place.es?` · ${u.place}: ${hl(L(a.place))}`:""}</div></div><span class="tog" aria-hidden="true">+</span></summary>
<div class="abody">${a.intro.length?`<div class="intro">${blocks(a.intro)}</div>`:""}${a.sections.map(s=>section(a,s)).join("")}</div></details></article>`;
}

function vTimeline(){
 const u=UI[S.lang];
 const list=arcs.filter(a=>a.kind==="story"&&(S.group==="all"||a.group===S.group)&&hit(arcText(a))).sort((x,y)=>x[S.order]-y[S.order]);
 const ch=byId.chrono;
 return `<div class="tools">${GROUPS.map(([k,a,b])=>`<button class="chip" data-g="${k}" aria-pressed="${S.group===k}" style="--c:${COL[k]||"var(--gold)"}">${k==="all"?u.all:esc(S.lang==="en"&&b?b:a)}</button>`).join("")}
<span class="sep"></span>
<div class="seg2"><button class="chip" data-o="chr" aria-pressed="${S.order==="chr"}">${u.chr}</button> <button class="chip" data-o="rel" aria-pressed="${S.order==="rel"}">${u.rel}</button></div>
<label><input type="checkbox" id="hid"${S.hidden?" checked":""}> ${u.hidden}</label>
<label><input type="checkbox" id="spl"${S.spoil?" checked":""}> ${u.spoil}</label>
<button class="chip" id="exp">${u.expand}</button><button class="chip" id="col">${u.collapse}</button></div>
${!S.q&&S.group==="all"?`<details class="chron"><summary>${u.summary}<span class="tog">+</span></summary><ol>${[...ch.intro,...ch.sections.flatMap(s=>s.blocks)].map(b=>`<li>${txt(b)}${tag(b)}</li>`).join("")}</ol></details>`:""}
<div class="tl${S.hidden?"":" hide-hidden"}">${list.map(arcCard).join("")||`<p class="empty">${u.none}</p>`}</div>`;
}

function vCharacters(){
 const u=UI[S.lang],m=new Map();
 for(const a of arcs)for(const s of a.sections)for(const r of s.annex){
  const k=r.name.es; if(!m.has(k))m.set(k,{name:r.name,items:[]});
  m.get(k).items.push({a,s,desc:r.desc});
 }
 const all=[...m.values()].sort((x,y)=>L(x.name).localeCompare(L(y.name)));
 const list=all.filter(c=>hit(c.name.es+" "+c.name.en+" "+c.items.map(i=>i.desc.es+" "+i.desc.en).join(" ")));
 return `<p class="count">${u.chars(all.length)}</p><div class="grid">${list.map(c=>{const f=c.items[0];return `<div class="card" style="--c:${COL[f.a.group]}"><h3>${hl(L(c.name))}</h3><p>${hl(L(c.items[c.items.length-1].desc))}</p>
<p class="where">${u.appears}: ${c.items.map(i=>`<a href="#arc-${i.a.id}" data-sec="${i.s.id}">${esc(L(i.a.title).split(" — ")[0])}${i.s.num?` · ${u.ch} ${esc(i.s.num)}`:""}</a>`).join("")}</p></div>`}).join("")||`<p class="empty">${u.none}</p>`}</div>`;
}
function vList(id){
 const u=UI[S.lang],a=byId[id],items=a.intro.filter(b=>hit(b.text.es+" "+b.text.en));
 const parts=items.map(b=>{const t=L(b.text),i=t.indexOf(":");return i>0&&i<70?`<div class="card"><h3>${hl(t.slice(0,i))}</h3><p>${hl(t.slice(i+1).trim())}</p></div>`:`<div class="card"><p>${hl(t)}</p></div>`});
 return `<h2 style="font-size:28px;margin-bottom:14px">${esc(L(a.title))}</h2><div class="grid">${parts.join("")||`<p class="empty">${u.none}</p>`}</div>`;
}
function vAbout(){
 const u=UI[S.lang],h=byId.howto,src=byId.sources;
 return `<div class="prose"><h2>${esc(L(h.title))}</h2>${blocks(h.intro)}
<h2>${u.dbh}</h2><p>${u.dbp}</p>
<h2>${esc(L(src.title))}</h2>${blocks(src.intro)}
<h2>${u.srcs}</h2><ul class="bl">${DB.meta.sources.map(s=>`<li><a href="${esc(s.url)}">${esc(s.name)}</a>${tag(s)}</li>`).join("")}</ul></div>`;
}


/* ---------- calendar view (release windows, like an event tracker) ---------- */
const DAY=864e5, PX={all:0.9,year:5,month:34};
const d0=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const today=()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())};
const ini=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
let clock=null;
const slug=n=>n.toLowerCase().replace(/['’]/g,"").trim().replace(/\s+/g,"-");
const pic=n=>{const P=DB.meta.portraits;return P?`<img src="${esc(P.base.replace("{slug}",slug(n)))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:""};
function vCalendar(){
 const u=UI[S.lang],c=u.cal,px=PX[S.zoom],now=today();
 const start=new Date(2018,6,1),end=new Date(now.getFullYear(),now.getMonth()+(S.zoom==="month"?2:6),1);
 const X=d=>Math.round((d-start)/DAY*px),W=X(end);
 const loc=S.lang==="es"?"es-CL":"en-US";
 // header
 let top="",bot="";
 if(S.zoom==="all"){
  for(let y=2018;y<=end.getFullYear();y++){const a=new Date(Math.max(new Date(y,0,1),start)),b=new Date(Math.min(new Date(y+1,0,1),end));if(b>a)top+=`<span class="hm" style="left:${X(a)}px;width:${X(b)-X(a)}px">${y}</span>`}
 }else{
  for(let m=new Date(start);m<end;m=new Date(m.getFullYear(),m.getMonth()+1,1)){const n=new Date(m.getFullYear(),m.getMonth()+1,1);
   top+=`<span class="hm" style="left:${X(m)}px;width:${X(n)-X(m)}px">${m.toLocaleDateString(loc,{month:S.zoom==="month"?"long":"short",year:"numeric"})}</span>`}
  if(S.zoom==="month")for(let d=new Date(start);d<end;d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)){
   const wd=d.toLocaleDateString(loc,{weekday:"short"}).slice(0,2);
   bot+=`<span class="hd${d.getDay()===0?" sun":""}" style="left:${X(d)}px;width:${px}px"><i>${wd}</i>${d.getDate()}</span>`}
 }
 const marks=DB.meta.markers.map(m=>`<span class="mk" style="left:${X(d0(m.date))}px" title="${esc(L(m.name))} · ${esc(m.date)}"></span>`).join("");
 // lanes
 const lanes=DB.meta.lanes.map(l=>{
  const bars=arcs.filter(a=>a.release&&a.release.lane===l.id).map(a=>{
   const r=a.release,s=d0(r.start),e=r.end?new Date(d0(r.end).getTime()+DAY):end,live=!r.end;
   const days=Math.round(((live?now:e)-s)/DAY);
   const chip=live?`${c.ongoing} · ${days}${c.days}`:`${days}${c.days}`;
   const w=X(e)-X(s);
   const heads=w>330?`<span class="heads">${r.heroes.map(h=>`<b title="${esc(h)}">${esc(ini(h))}${pic(h)}</b>`).join("")}</span>`:"";
   return `<button class="cbar${live?" live":""}" data-bar="${a.id}" style="left:${X(s)}px;width:${w}px;--c:${COL[a.group]}" title="${esc(L(a.title))} · ${esc(r.start)}${r.end?" → "+esc(r.end):""} — ${c.open}">
<span class="lab"><span class="chip">${esc(chip)}</span><span class="bt">${esc(L(a.title))}</span>${a.new?`<span class="new">${u.new}</span>`:""}</span>${heads}</button>`}).join("");
  return `<div class="lane"><div class="ll">${esc(L(l.name))}</div><div class="lt" style="width:${W}px">${bars}</div></div>`}).join("");
 return `<div class="tools">${["all","year","month"].map(z=>`<button class="chip" data-z="${z}" aria-pressed="${S.zoom===z}">${c[z]}</button>`).join("")}<span class="sep"></span><span class="count" style="margin:0">${c.note}</span></div>
<div class="cal" id="cal"><div class="cin" style="width:${W+150}px">
<div class="ch"><div class="ll"></div><div class="lt" style="width:${W}px"><div class="r1">${top}${marks}</div>${bot?`<div class="r2">${bot}</div>`:""}</div></div>
${lanes}
<div class="now" style="left:${150+X(now)+(S.zoom==="month"?px/2:0)}px"><span id="clk"></span></div>
</div></div>`;
}
function calAfter(){
 const cal=$("cal"),n=cal.querySelector(".now");
 cal.style.scrollBehavior="auto";cal.scrollLeft=Math.max(0,n.offsetLeft-cal.clientWidth*0.62);cal.style.scrollBehavior="";
 const tick=()=>{const k=$("clk");if(!k){clearInterval(clock);clock=null;return}k.textContent=new Date().toLocaleTimeString("es-CL",{hour12:false})};
 tick();if(!clock)clock=setInterval(tick,1000);
}
const VIEWS={timeline:vTimeline,calendar:vCalendar,characters:vCharacters,glossary:()=>vList("glossary"),variants:()=>vList("variants"),about:vAbout};
function view(){const h=location.hash.slice(1);return VIEWS[h]?h:"timeline"}

function render(){
 const u=UI[S.lang],v=view();
 document.documentElement.lang=S.lang;
 $("h-title").textContent=L(DB.meta.title);$("h-intro").textContent=u.intro;$("q").placeholder=u.q;
 $("l-es").setAttribute("aria-pressed",S.lang==="es");$("l-en").setAttribute("aria-pressed",S.lang==="en");
 $("tabs").innerHTML=Object.entries(u.tabs).map(([k,t])=>`<a href="#${k}"${k===v?' aria-current="page"':""}>${t}</a>`).join("");
 $("news").hidden=v!=="timeline";$("n-h").textContent=u.nh;$("n-p").textContent=u.np;$("n-go").textContent=u.go;
 $("main").innerHTML=VIEWS[v]();if(v==="calendar")calAfter();
 $("foot").innerHTML=`<p>${u.foot}</p><p>PDF: ${esc(DB.meta.pdfDate)} · DB: ${esc(DB.meta.updated)}</p>`;
 save();
}
function goArc(id,secId){
 if(view()!=="timeline")history.replaceState(null,"","#timeline");
 S.group="all";S.q="";$("q").value="";S.open.add(id);render();
 const el=secId&&$(secId)||$("arc-"+id); if(!el)return;
 if(el.tagName==="DETAILS")el.open=true;
 el.scrollIntoView({behavior:"smooth",block:"start"});
}

$("l-es").onclick=()=>{S.lang="es";render()};
$("l-en").onclick=()=>{S.lang="en";render()};
$("q").oninput=e=>{S.q=e.target.value.trim();render()};
$("n-go").onclick=()=>goArc("ep6b");
$("main").addEventListener("click",e=>{
 const sp=e.target.closest(".spo");if(sp){sp.classList.add("on");return}
 const z=e.target.closest("[data-z]");if(z){S.zoom=z.dataset.z;render();return}
 const bar=e.target.closest("[data-bar]");if(bar){location.hash="timeline";goArc(bar.dataset.bar);return}
 const g=e.target.closest("[data-g]");if(g){S.group=g.dataset.g;render();return}
 const o=e.target.closest("[data-o]");if(o){S.order=o.dataset.o;render();return}
 if(e.target.id==="exp"){arcs.forEach(a=>S.open.add(a.id));document.querySelectorAll("#main details").forEach(d=>d.open=true);return}
 if(e.target.id==="col"){S.open.clear();document.querySelectorAll("#main details").forEach(d=>d.open=false);return}
 const a=e.target.closest("a[href^='#arc-']");if(a){e.preventDefault();goArc(a.getAttribute("href").slice(5),a.dataset.sec)}
});
$("main").addEventListener("change",e=>{if(e.target.id==="spl"){S.spoil=e.target.checked;render();return}if(e.target.id==="hid"){S.hidden=e.target.checked;document.querySelector(".tl")?.classList.toggle("hide-hidden",!S.hidden);save()}});
$("main").addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.id&&!S.q){d.open?S.open.add(d.dataset.id):S.open.delete(d.dataset.id)}},true);
$("main").addEventListener("keydown",e=>{const sp=e.target.closest(".spo");if(sp&&(e.key==="Enter"||e.key===" ")){e.preventDefault();sp.classList.add("on")}});
document.addEventListener("error",e=>{if(e.target.tagName==="IMG"&&e.target.closest(".heads"))e.target.remove()},true);
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(h.startsWith("arc-")&&byId[h.slice(4)])goArc(h.slice(4));else render()});

render();
const h0=location.hash.slice(1);if(h0.startsWith("arc-")&&byId[h0.slice(4)])goArc(h0.slice(4));
}
