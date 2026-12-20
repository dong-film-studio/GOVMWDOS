/* Shared lane engine: strip, lanes, Home, layouts, command line, boot. Each OS supplies its own apps. */
(()=>{
const $=s=>document.querySelector(s),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e},pad=n=>String(n).padStart(2,"0"),esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}},root=document.documentElement;
const MWD=window.MWD={h,pad,esc,store,speed:1};
MWD.setAccent=c=>{root.style.setProperty("--ac",c);store("ac."+MWD.key,c)};
MWD.full=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{(root.requestFullscreen||root.webkitRequestFullscreen||(()=>{})).call(root,{navigationUI:"hide"});navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}};
MWD.start=C=>{
 const K=MWD.key=C.key,st={open:[],notes:[]},lanes=$("#lanes"),tabs=$("#tabs"),cmd=$("#cmd"),home=$("#home"),Q=new URLSearchParams(location.search);
 const ALIAS=Object.assign({"00":"inbox",lane00:"inbox",set:"settings"},C.alias),APPS=Object.assign({},C.apps);
 const refresh=id=>{const L=st.open.find(l=>l.id===id);if(L){L.body.innerHTML="";APPS[id].render(L.body,L)}};
 const notify=x=>{st.notes.push({t:new Date().toTimeString().slice(0,5),x:esc(x)});refresh("inbox");layout()};
 APPS.inbox={label:"Lane 00",desc:"quiet notifications",cap:"quiet",render(b){if(!st.notes.length)b.append(h("p","mu","Nothing waiting. Nothing will interrupt you."));st.notes.slice().reverse().forEach(n=>b.append(h("div","ni",`<span class="m mu">${n.t}</span><span>${n.x}</span>`)))}};
 APPS.settings={label:"Settings",desc:"accent, density, immersion",cap:"tokens",render(b){
  b.append(h("div","cap2 m","ACCENT"));[["amber","#E8A33D"],["cyan","#4FC3D9"],["green","#7BC47F"],["red","#E5534B"],["violet","#A78BFA"]].forEach(([n,c])=>{const x=h("button","chip",n);x.style.borderColor=c;x.onclick=()=>MWD.setAccent(c);b.append(x)});
  b.append(h("div","cap2 m","DENSITY"));[["comfortable",0],["tight",1]].forEach(([n,v])=>{const x=h("button","chip",n);x.onclick=()=>{document.body.classList.toggle("tight",!!v);store("tight",v)};b.append(x)});
  b.append(h("div","cap2 m","IMMERSION"));const f=h("button","chip","fullscreen"),k=h("button","chip","hide cursor");f.onclick=MWD.full;k.onclick=()=>document.body.classList.toggle("nocur");b.append(f,k)}};
 const G=C.groups.map(g=>[g[0],g[1].slice()]);let S=G.find(g=>g[0]==="System");if(!S)G.push(S=["System",[]]);S[1].push("inbox","settings");
 const visible=()=>innerWidth>=1000?3:innerWidth>=640?2:1;
 const saved=()=>{try{return JSON.parse(store(K+".lay")||"{}")}catch(e){return{}}},allLay=()=>Object.assign({},C.layouts,saved());
 function layout(){const n=visible();root.style.setProperty("--lw",n===1?"calc(100% - 44px)":100/n+"%");
  lanes.querySelectorAll(".ghost").forEach(g=>g.remove());if(st.open.length<n+1)lanes.append(h("section","ln ghost",`<div class="big m">${pad(st.open.length+1)}</div><div>Type below, or press Home, to open something here.</div>`));
  tabs.innerHTML="";st.open.forEach((L,i)=>{const t=h("button","tab",`<span>${pad(i+1)}</span>${APPS[L.id].label}`);t.onclick=()=>go(L);L.tab=t;tabs.append(t)});
  const q=h("button","tab"+(st.notes.length?" on":""),`<span>00</span>${st.notes.length?"<b></b>":""}`);q.setAttribute("aria-label","Lane 00, "+st.notes.length+" waiting");q.onclick=()=>open("inbox");tabs.append(q);mark()}
 function mark(){const lw=(st.open[0]&&st.open[0].el.offsetWidth)||1,i=Math.round(lanes.scrollLeft/lw),n=visible();st.open.forEach((L,k)=>L.tab&&L.tab.classList.toggle("on",k>=i&&k<i+n))}
 const go=L=>L.el.scrollIntoView({behavior:"smooth",inline:"start",block:"nearest"});
 function open(id,quiet){id=ALIAS[id]||id;const a=APPS[id];if(!a)return false;let L=st.open.find(l=>l.id===id);
  if(!L){const el=h("section","ln"),cap=h("div","cap",`<span>${a.label} · ${a.cap}</span>`),x=h("button","x","×"),body=h("div","bd");x.setAttribute("aria-label","Close "+a.label);x.onclick=()=>close(id);cap.append(x);el.append(cap,body);el.setAttribute("aria-label",a.label);L={id,el,body};st.open.push(L);lanes.append(el);a.render(body,L)}
  layout();if(!quiet)setTimeout(()=>go(L),30);return true}
 function close(id){const L=st.open.find(l=>l.id===id);if(!L)return;L.stop&&L.stop();L.el.remove();st.open=st.open.filter(l=>l!==L);layout()}
 function sync(){st.open.forEach(l=>lanes.append(l.el));layout()}
 function move(id,d){const i=st.open.findIndex(l=>l.id===id),j=i+d;if(j<0||j>=st.open.length)return;[st.open[i],st.open[j]]=[st.open[j],st.open[i]];sync()}
 function layoutTo(ids){st.open.filter(l=>!ids.includes(l.id)).forEach(l=>close(l.id));ids.forEach(id=>open(id,1));st.open.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));sync();lanes.scrollTo(0,0)}
 function showHome(v){const on=v===undefined?home.hidden:!!v;home.hidden=!on;if(on)renderHome()}
 function renderHome(){home.innerHTML="";const d=new Date();
  home.append(h("div","hd",`<div class="t">${d.toTimeString().slice(0,5)}</div><div class="d mu">${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</div>`));
  const grid=h("div","hg"),A=h("div","hc");A.append(h("div","cap2 m","APPS"));
  G.forEach(([g,ids])=>{A.append(h("div","cap3 m mu",g));ids.forEach(id=>{const a=APPS[id],on=!!st.open.find(l=>l.id===id),row=h("div","hr"),b=h("button","hm",`<span>${a.label}</span><span class="k">${a.desc||""}</span>`),t=h("button","ht"+(on?" on":""),on?"on":"off");b.onclick=()=>{open(id);showHome(0)};t.setAttribute("aria-label",(on?"Close ":"Open ")+a.label+" lane");t.onclick=()=>{on?close(id):open(id,1);renderHome()};row.append(b,t);A.append(row)})});
  const Lc=h("div","hc");Lc.append(h("div","cap2 m","LANES, IN ORDER"));if(!st.open.length)Lc.append(h("p","mu","No lanes open. Pick an app."));
  st.open.forEach((L,i)=>{const r=h("div","hr");r.append(h("span","hm2",`<span class="m">${pad(i+1)}</span>${APPS[L.id].label}`));["↑","↓","×"].forEach((s,k)=>{const b=h("button","ht",s);b.setAttribute("aria-label",["Move earlier","Move later","Close"][k]+" "+APPS[L.id].label);b.onclick=()=>{k<2?move(L.id,k?1:-1):close(L.id);renderHome()};r.append(b)});Lc.append(r)});
  const Y=h("div","hc");Y.append(h("div","cap2 m","LAYOUTS"));const al=allLay();
  Object.keys(al).forEach(n=>{const b=h("button","hm hl",`<span>${n}</span><span class="k">${al[n].length} lanes</span>`);b.onclick=()=>{layoutTo(al[n]);showHome(0)};Y.append(b)});
  const sv=h("button","chip","save current");sv.style.marginTop="16px";sv.onclick=()=>{const s=saved();s["Saved "+(Object.keys(s).length+1)]=st.open.map(l=>l.id);store(K+".lay",JSON.stringify(s));renderHome()};Y.append(sv);
  grid.append(A,Lc,Y);home.append(grid)}
 MWD.api={open,close,lanes:()=>st.open,layout:n=>layoutTo(allLay()[n]||[]),notify};
 function run(v){v=v.trim();if(!v)return;const [c,...r]=v.split(/\s+/),a=r.join(" "),k=c.toLowerCase();
  if(k==="home")return showHome();if(open(k))return showHome(0);if(k==="open"&&open(a.toLowerCase()))return showHome(0);
  if(k==="close")return close(ALIAS[a.toLowerCase()]||a.toLowerCase());
  if(k==="layout"){const n=Object.keys(allLay()).find(x=>x.toLowerCase()===a.toLowerCase());if(n){layoutTo(allLay()[n]);return showHome(0)}}
  if(k==="accent"&&a)return MWD.setAccent(a);if(k==="full"||k==="fullscreen")return MWD.full();if(k==="notify")return notify(a||"Test notification");
  if(k==="help"){notify("home · open <app> · close <app> · layout <name> · accent #hex · notify <text> · full");return open("inbox")}
  notify("Unknown command: "+v)}
 $("#brand").innerHTML=`<i></i>${C.name}`;$("#brand").onclick=()=>showHome();$("#fs").onclick=MWD.full;
 $("#bar").onsubmit=e=>{e.preventDefault();run(cmd.value);cmd.value="";cmd.blur()};
 ["home"].concat(C.chips).forEach(n=>{const c=h("button","chip",n==="home"?"Home":APPS[n].label);c.type="button";c.onclick=()=>n==="home"?showHome():(open(n),showHome(0));$("#chips").append(c)});
 addEventListener("keydown",e=>{if(e.altKey&&e.code==="Space"||(e.key==="/"&&document.activeElement!==cmd)){e.preventDefault();cmd.focus()}else if(e.altKey&&e.key==="h")showHome();else if(e.key==="Escape"){showHome(0);cmd.blur()}else if(e.key==="F11"){e.preventDefault();MWD.full()}});
 lanes.addEventListener("scroll",mark,{passive:true});addEventListener("resize",layout);
 const clk=()=>{$("#clk").textContent=new Date().toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).replace(",","")};clk();setInterval(clk,15000);
 if(store("ac."+K))root.style.setProperty("--ac",store("ac."+K));if(store("tight")==="1")document.body.classList.add("tight");
 const boot=$("#boot"),start=()=>{boot.classList.add("off");if(!Q.has("nofull"))MWD.full();layoutTo((Q.get("open")||C.open.join(",")).split(","));if(!Q.has("nohome"))showHome(1)};
 if(Q.has("noboot")){boot.remove();start()}else{let i=0;const tick=()=>{if(i<C.boot.length){boot.innerHTML+=C.boot[i++]+"<br>";setTimeout(tick,i<C.boot.length-1?260:0)}};tick();
  boot.onclick=boot.onkeydown=e=>{if(e.type==="click"||e.key==="Enter"||e.key===" "){boot.onclick=boot.onkeydown=null;start()}}}
 layout();
};
})();
