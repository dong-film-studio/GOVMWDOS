/* Shared lane engine: strip, lanes, tile Home, layouts, settings, command line, boot. */
(()=>{
const $=s=>document.querySelector(s),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e},pad=n=>String(n).padStart(2,"0"),esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}},root=document.documentElement;
const J=(k,d)=>{try{return Object.assign(d,JSON.parse(store(k)||"{}"))}catch(e){return d}};
const MWD=window.MWD={h,pad,esc,store,speed:1};
const GLY={play:"M6 4l14 8-14 8z",search:"M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l5 5",mail:"M3 5h18v14H3zM3 6l9 7 9-7",calendar:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",calc:"M6 3h12v18H6zM9 7h6M9 12h1M14 12h1M9 16h1M14 16h1",clock:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2",photo:"M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9h.01",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",cloud:"M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6 1A3.5 3.5 0 0 1 17 18z",terminal:"M3 5h18v14H3zM7 10l3 2-3 2M12 15h5",chat:"M4 5h16v11H9l-5 4z",user:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 20a8 8 0 0 1 16 0",camera:"M4 7h4l2-3h4l2 3h4v13H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7",brush:"M4 20c0-3 2-4 4-4l9-9 3 3-9 9c0 2-2 4-7 4z",bag:"M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",trash:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13",news:"M4 5h13v14H4zM17 9h3v10h-3M7 9h7M7 13h7M7 16h4",rec:"M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4",live:"M4 8a12 12 0 0 1 16 0M7 12a8 8 0 0 1 10 0M12 16h.01",grid:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",files:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",notes:"M6 3h9l4 4v14H6zM9 12h7M9 16h5",tasks:"M4 4h16v16H4zM8 12l3 3 5-6",settings:"M4 7h16M4 17h16M14 4v6M9 14v6",inbox:"M3 13l3-8h12l3 8v6H3zM3 13h5l1 2h6l1-2h5",pad:"M5 4h14v16H5zM8 9h8M8 13h8M8 17h4",list:"M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1",star:"M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.2L12 17l-5.5 3.1 1-6.2L3 9.5l6.3-.9z",bolt:"M13 3L5 14h6l-1 7 8-11h-6z",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",map:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",radar:"M12 12L19 5M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5",chart:"M4 4v16h16M7 15l4-5 3 3 5-7",pods:"M3 12a9 5 0 1 0 18 0 9 5 0 0 0-18 0M12 7v10",wave:"M2 12c3-8 5-8 8 0s5 8 8 0 2-4 4-4",dot:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",swarm:"M5 5h2v2H5zM11 3h2v2h-2zM17 6h2v2h-2zM8 11h2v2H8zM14 9h2v2h-2zM5 16h2v2H5zM11 15h2v2h-2zM17 14h2v2h-2zM9 20h2v1H9z"};
MWD.glyphs=Object.keys(GLY);MWD.glyph=(g,s)=>`<svg viewBox="0 0 24 24" width="${s||24}" height="${s||24}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${GLY[g]||GLY.grid}"/></svg>`;
const THEMES={Default:null,Midnight:{bg:"#0B1020",ln:"#232B45",tx:"#E6EAF7",mu:"#8A93B5"},Paper:{bg:"#F3F1EC",ln:"#D4D0C6",tx:"#1B1D20",mu:"#5F636A"},Terminal:{bg:"#0A0F0A",ln:"#1F3320",tx:"#C8F0C8",mu:"#6FA070"}};
const COLS=[["plain",""],["amber","#E8A33D"],["cyan","#4FC3D9"],["green","#7BC47F"],["red","#E5534B"],["violet","#A78BFA"],["pink","#F28DB2"]];
MWD.full=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{(root.requestFullscreen||root.webkitRequestFullscreen||(()=>{})).call(root,{navigationUI:"hide"});navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}};
MWD.start=C=>{
 const resume=(()=>{try{return JSON.parse(store(C.key+".open"))}catch(e){return null}})();
 const K=MWD.key=C.key,st={open:[],notes:[]},lanes=$("#lanes"),tabs=$("#tabs"),cmd=$("#cmd"),home=$("#home"),Q=new URLSearchParams(location.search);
 const cfg=J(K+".cfg",{theme:"Default",ac:"",fs:15,rad:4,lanes:0,h12:0,name:"",tight:0,nocur:0}),T=J(K+".tiles",{order:[],hidden:[],custom:{},over:{}});
 const saveCfg=()=>store(K+".cfg",JSON.stringify(cfg)),saveT=MWD.saveTiles=()=>store(K+".tiles",JSON.stringify(T));
 const ALIAS=Object.assign({"00":"inbox",lane00:"inbox",set:"settings"},C.alias),APPS=Object.assign({},C.apps);
 let editing=0,editor=null;
 function applyCfg(){const t=THEMES[cfg.theme];["bg","ln","tx","mu"].forEach(k=>t?root.style.setProperty("--"+k,t[k]):root.style.removeProperty("--"+k));
  cfg.ac?root.style.setProperty("--ac",cfg.ac):root.style.removeProperty("--ac");root.style.setProperty("--fs",cfg.fs+"px");root.style.setProperty("--rad",cfg.rad+"px");
  document.body.classList.toggle("tight",!!cfg.tight);document.body.classList.toggle("nocur",!!cfg.nocur);if(st.open)layout();clk()}
 MWD.setAccent=c=>{cfg.ac=c;saveCfg();applyCfg()};
 const refresh=id=>{const L=st.open.find(l=>l.id===id);if(L){L.body.innerHTML="";try{APPS[id].render(L.body,L)}catch(e){L.body.append(h("p","mu","This app hit an error and could not load."));console.error(e)}}};
 const notify=x=>{st.notes.push({t:new Date().toTimeString().slice(0,5),x:esc(x)});refresh("inbox");layout()};
 APPS.inbox={label:"Lane 00",desc:"quiet notifications",cap:"quiet",glyph:"inbox",render(b){if(!st.notes.length)b.append(h("p","mu","Nothing waiting. Nothing will interrupt you."));st.notes.slice().reverse().forEach(n=>b.append(h("div","ni",`<span class="m mu">${n.t}</span><span>${n.x}</span>`)))}};
 const grp=(b,t,items,cur,fn)=>{b.append(h("div","cap2 m",t));items.forEach(([n,v])=>{const x=h("button","chip"+(String(cur)===String(v)?" on":""),n);x.onclick=()=>{fn(v);saveCfg();applyCfg();refresh("settings")};b.append(x)})};
 APPS.settings={label:"Settings",desc:"theme, accent, size, lanes",cap:"customise",glyph:"settings",render(b){
  grp(b,"THEME",Object.keys(THEMES).map(n=>[n,n]),cfg.theme,v=>cfg.theme=v);
  b.append(h("div","cap2 m","ACCENT"));COLS.slice(1).forEach(([n,c])=>{const x=h("button","chip"+(cfg.ac===c?" on":""),n);x.style.borderColor=c;x.onclick=()=>{MWD.setAccent(c);refresh("settings")};b.append(x)});
  const ci=h("input");ci.type="color";ci.value=cfg.ac||"#E8A33D";ci.setAttribute("aria-label","Custom accent colour");ci.oninput=()=>MWD.setAccent(ci.value);b.append(ci);
  grp(b,"TEXT SIZE",[["small",13],["default",15],["large",17],["x-large",20]],cfg.fs,v=>cfg.fs=v);
  grp(b,"CORNERS",[["square",0],["soft",8],["round",16]],cfg.rad,v=>cfg.rad=v);
  grp(b,"LANES ON SCREEN",[["auto",0],["1",1],["2",2],["3",3],["4",4]],cfg.lanes,v=>cfg.lanes=v);
  grp(b,"DENSITY",[["comfortable",0],["tight",1]],cfg.tight,v=>cfg.tight=v);
  grp(b,"CLOCK",[["24h",0],["12h",1]],cfg.h12,v=>cfg.h12=v);
  b.append(h("div","cap2 m","YOUR NAME"));const n=h("input","add");n.value=cfg.name;n.placeholder="Shown on Home";n.setAttribute("aria-label","Your name");n.oninput=()=>{cfg.name=n.value;saveCfg()};b.append(n);
  b.append(h("div","cap2 m","IMMERSION"));const f=h("button","chip","fullscreen"),k=h("button","chip","hide cursor"),r=h("button","chip","reset everything");f.onclick=MWD.full;k.onclick=()=>{cfg.nocur=cfg.nocur?0:1;saveCfg();applyCfg()};r.onclick=()=>{if(confirm("Reset theme, tiles, layouts and settings?")){[".cfg",".tiles",".lay"].forEach(s=>store(K+s,null));location.reload()}};b.append(f,k,r)}};
 const reg=id=>{const c=T.custom[id];APPS[id]={label:c.label,desc:c.type,cap:c.type,glyph:c.glyph,color:c.color,render:(b,L)=>C.types[c.type](b,L,c.data,saveT)}};
 Object.keys(T.custom).forEach(reg);Object.entries(T.over).forEach(([id,o])=>{if(APPS[id]&&o.label)APPS[id].label=o.label});
 const G=C.groups.map(g=>[g[0],g[1].slice()]);let S=G.find(g=>g[0]==="System");if(!S)G.push(S=["System",[]]);S[1].push("inbox","settings");
 const auto=()=>innerWidth>=1000?3:innerWidth>=640?2:1,visible=()=>cfg.lanes&&innerWidth>=640?cfg.lanes:auto();
 const saved=()=>{try{return JSON.parse(store(K+".lay")||"{}")}catch(e){return{}}},allLay=()=>Object.assign({},C.layouts,saved());
 function layout(){const n=visible();root.style.setProperty("--lw",n===1?"calc(100% - 44px)":100/n+"%");
  lanes.querySelectorAll(".ghost").forEach(g=>g.remove());if(st.open.length<n+1)lanes.append(h("section","ln ghost",`<div class="big m">${pad(st.open.length+1)}</div><div>Type below, or press Home, to open something here.</div>`));
  tabs.innerHTML="";st.open.forEach((L,i)=>{const t=h("button","tab",`<span>${pad(i+1)}</span>${esc(APPS[L.id].label)}`);t.onclick=()=>go(L);L.tab=t;tabs.append(t)});
  const q=h("button","tab"+(st.notes.length?" on":""),`<span>00</span>${st.notes.length?"<b></b>":""}`);q.setAttribute("aria-label","Lane 00, "+st.notes.length+" waiting");q.onclick=()=>open("inbox");tabs.append(q);mark();store(K+".open",JSON.stringify(st.open.map(l=>l.id)))}
 function mark(){const lw=(st.open[0]&&st.open[0].el.offsetWidth)||1,i=Math.round(lanes.scrollLeft/lw),n=visible();st.open.forEach((L,k)=>L.tab&&L.tab.classList.toggle("on",k>=i&&k<i+n))}
 const go=L=>L.el.scrollIntoView({behavior:"smooth",inline:"start",block:"nearest"});
 function maxi(id){const L=st.open.find(l=>l.id===id);if(!L)return;const on=!L.el.classList.contains("max");st.open.forEach(l=>{const m=l===L&&on;l.el.classList.toggle("max",m);l.mx.textContent=m?"⤡":"⤢";l.mx.setAttribute("aria-label",(m?"Restore ":"Maximise ")+APPS[l.id].label)});showHome(0)}
 function open(id,quiet){id=ALIAS[id]||id;const a=APPS[id];if(!a)return false;let L=st.open.find(l=>l.id===id);
  if(!L){const el=h("section","ln"),cap=h("div","cap",`<span>${esc(a.label)} · ${a.cap}</span>`),cc=h("div","cc"),mx=h("button","x","⤢"),x=h("button","x","×"),body=h("div","bd");mx.setAttribute("aria-label","Maximise "+a.label);x.setAttribute("aria-label","Close "+a.label);mx.onclick=()=>maxi(id);x.onclick=()=>close(id);cc.append(mx,x);cap.append(cc);el.append(cap,body);el.setAttribute("aria-label",a.label);L={id,el,body,mx};st.open.push(L);lanes.append(el);try{a.render(body,L)}catch(e){body.append(h("p","mu","This app hit an error and could not load."));console.error(e)}}
  layout();if(!quiet)setTimeout(()=>go(L),30);return true}
 function close(id){const L=st.open.find(l=>l.id===id);if(!L)return;L.stop&&L.stop();L.el.remove();st.open=st.open.filter(l=>l!==L);layout()}
 function sync(){st.open.forEach(l=>lanes.append(l.el));layout()}
 function move(id,d){const i=st.open.findIndex(l=>l.id===id),j=i+d;if(j<0||j>=st.open.length)return;[st.open[i],st.open[j]]=[st.open[j],st.open[i]];sync()}
 function layoutTo(ids){ids=ids.filter(i=>APPS[i]);st.open.filter(l=>!ids.includes(l.id)).forEach(l=>close(l.id));ids.forEach(id=>open(id,1));st.open.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));sync();lanes.scrollTo(0,0)}
 /* ---- Home ---- */
 const metaOf=id=>{const o=T.over[id]||{},a=APPS[id];return{glyph:o.glyph||a.glyph||"grid",color:o.color!==undefined?o.color:a.color||""}};
 const tileIds=()=>{const ids=Object.keys(APPS).filter(id=>!T.hidden.includes(id)),o=T.order.filter(id=>ids.includes(id));return o.concat(ids.filter(id=>!o.includes(id)))};
 function showHome(v){const on=v===undefined?home.hidden:!!v;home.hidden=!on;if(on)renderHome()}
 const mv=(id,d)=>{const ids=tileIds(),i=ids.indexOf(id),j=i+d;if(j<0||j>=ids.length)return;[ids[i],ids[j]]=[ids[j],ids[i]];T.order=ids;saveT();renderHome()};
 const del=id=>{if(!confirm("Remove "+APPS[id].label+"?"))return;close(id);if(T.custom[id]){delete T.custom[id];delete T.over[id];delete APPS[id]}else T.hidden.push(id);saveT();renderHome()};
 const edit=id=>{const m=metaOf(id);editor={id,label:APPS[id].label,glyph:m.glyph,color:m.color};renderHome()};
 function saveEd(){const E=editor,label=(E.label||"").trim()||"Untitled";let id=E.id;if(!id){id="c"+Date.now().toString(36);T.custom[id]={type:E.type,label,glyph:E.glyph,color:E.color,data:{}};reg(id);T.order=tileIds().concat(id)}
  T.over[id]={label,glyph:E.glyph,color:E.color};APPS[id].label=label;saveT();editor=null;renderHome();layout()}
 function tile(id){const m=metaOf(id),on=!!st.open.find(l=>l.id===id),w=h("div","tile"+(on?" on":"")),b=h("button","tb",`${MWD.glyph(m.glyph,28)}<span>${esc(APPS[id].label)}</span>`);if(m.color)b.style.color=m.color;
  b.onclick=()=>{if(editing)return edit(id);open(id);showHome(0)};w.append(b);
  if(editing){const c=h("div","tc");[["◂","Move earlier",()=>mv(id,-1)],["▸","Move later",()=>mv(id,1)],["✎","Edit",()=>edit(id)],["×","Remove",()=>del(id)]].forEach(([s,l,f])=>{const x=h("button","",s);x.setAttribute("aria-label",l+" "+APPS[id].label);x.onclick=f;c.append(x)});w.append(c)}return w}
 function editorPanel(){const E=editor,p=h("div","ed");p.append(h("div","cap2 m",E.id?"EDIT TILE":"NEW TILE"));
  if(!E.id){const r=h("div","chiprow");[["Pad (text)","pad"],["List (checklist)","list"]].forEach(([n,v])=>{const x=h("button","chip"+(E.type===v?" on":""),n);x.onclick=()=>{E.type=v;E.glyph=v;renderHome()};r.append(x)});p.append(r)}
  const i=h("input","add");i.value=E.label;i.placeholder="Name";i.setAttribute("aria-label","Tile name");i.oninput=()=>E.label=i.value;p.append(i);
  const gr=h("div","chiprow");gr.style.marginTop="12px";MWD.glyphs.forEach(g=>{const x=h("button","chip"+(E.glyph===g?" on":""),MWD.glyph(g,20));x.setAttribute("aria-label","Icon "+g);x.onclick=()=>{E.glyph=g;renderHome()};gr.append(x)});p.append(gr);
  const cr=h("div","chiprow");COLS.forEach(([n,c])=>{const x=h("button","chip"+(E.color===c?" on":""),n);if(c)x.style.borderColor=c;x.onclick=()=>{E.color=c;renderHome()};cr.append(x)});p.append(cr);
  const s=h("button","chip","Save"),c=h("button","chip","Cancel");s.onclick=saveEd;c.onclick=()=>{editor=null;renderHome()};p.append(s,c);return p}
 function renderHome(){home.innerHTML="";const d=new Date(),hr=d.getHours(),g=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening",hd=h("div","hbar");
  hd.append(h("div","hd",`<div class="t">${d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!!cfg.h12})}</div><div class="d mu">${g}${cfg.name?", "+esc(cfg.name):""} · ${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</div>`));
  if(C.editable){const e=h("button","chip"+(editing?" on":""),editing?"Done":"Edit tiles");e.onclick=()=>{editing=!editing;editor=null;renderHome()};hd.append(e)}
  home.append(hd);if(editor)home.append(editorPanel());
  const grid=h("div","hg"),A=h("div","hc");
  if(C.editable){A.append(h("div","cap2 m","APPS"));const tg=h("div","tg");tileIds().forEach(id=>tg.append(tile(id)));
   if(editing){const n=h("button","tile tb newt","+ New tile");n.onclick=()=>{editor={id:null,type:"pad",label:"",glyph:"pad",color:""};renderHome()};tg.append(n)}A.append(tg);
   if(editing&&T.hidden.length){A.append(h("div","cap3 m mu","REMOVED"));T.hidden.forEach(id=>{const x=h("button","chip","restore "+APPS[id].label);x.onclick=()=>{T.hidden=T.hidden.filter(z=>z!==id);saveT();renderHome()};A.append(x)})}}
  else G.forEach(([gn,ids])=>{A.append(h("div","cap3 m mu",gn));const tg=h("div","tg");ids.forEach(id=>tg.append(tile(id)));A.append(tg)});
  const R=h("div","hc");R.append(h("div","cap2 m","LANES, IN ORDER"));if(!st.open.length)R.append(h("p","mu","No lanes open. Pick an app."));
  st.open.forEach((L,i)=>{const r=h("div","hr");r.append(h("span","hm2",`<span class="m">${pad(i+1)}</span>${esc(APPS[L.id].label)}`));[["↑","Move earlier",()=>move(L.id,-1)],["↓","Move later",()=>move(L.id,1)],["⤢","Maximise",()=>maxi(L.id)],["×","Close",()=>close(L.id)]].forEach(([s,l,f])=>{const b=h("button","ht",s);b.setAttribute("aria-label",l+" "+APPS[L.id].label);b.onclick=()=>{f();if(!home.hidden)renderHome()};r.append(b)});R.append(r)});
  R.append(h("div","cap2 m","LAYOUTS"));const al=allLay(),sv=saved();
  Object.keys(al).forEach(n=>{const r=h("div","hr"),b=h("button","hm",`<span>${esc(n)}</span><span class="k">${al[n].length} lanes</span>`);b.onclick=()=>{layoutTo(al[n]);showHome(0)};r.append(b);if(sv[n]){const x=h("button","ht","×");x.setAttribute("aria-label","Delete layout "+n);x.onclick=()=>{delete sv[n];store(K+".lay",JSON.stringify(sv));renderHome()};r.append(x)}R.append(r)});
  const sb=h("button","chip","save current");sb.style.marginTop="16px";sb.onclick=()=>{const nm=prompt("Layout name","Saved "+(Object.keys(sv).length+1));if(nm){sv[nm]=st.open.map(l=>l.id);store(K+".lay",JSON.stringify(sv));renderHome()}};R.append(sb);
  grid.append(A,R);home.append(grid)}
 MWD.api={open,close,lanes:()=>st.open,layout:n=>layoutTo(allLay()[n]||[]),notify};
 function run(v){v=v.trim();if(!v)return;const [c,...r]=v.split(/\s+/),a=r.join(" "),k=c.toLowerCase();
  if(k==="home")return showHome();if(open(k))return showHome(0);if(k==="open"&&open(a.toLowerCase()))return showHome(0);
  if(k==="close")return close(ALIAS[a.toLowerCase()]||a.toLowerCase());if(k==="max")return maxi(ALIAS[a.toLowerCase()]||a.toLowerCase());
  if(k==="layout"){const n=Object.keys(allLay()).find(x=>x.toLowerCase()===a.toLowerCase());if(n){layoutTo(allLay()[n]);return showHome(0)}}
  if(k==="accent"&&a)return MWD.setAccent(a);if(k==="full"||k==="fullscreen")return MWD.full();if(k==="notify")return notify(a||"Test notification");
  if(k==="help"){notify("home · open <app> · close <app> · max <app> · layout <name> · accent #hex · notify <text> · full");return open("inbox")}
  notify("Unknown command: "+v)}
 $("#brand").innerHTML=`<i></i>${C.name}`;$("#brand").onclick=()=>showHome();$("#fs").onclick=MWD.full;
 $("#bar").onsubmit=e=>{e.preventDefault();run(cmd.value);cmd.value="";cmd.blur()};
 ["home"].concat(C.chips).forEach(n=>{const c=h("button","chip",n==="home"?"Home":esc(APPS[n].label));c.type="button";c.onclick=()=>n==="home"?showHome():(open(n),showHome(0));$("#chips").append(c)});
 addEventListener("keydown",e=>{if(e.altKey&&e.code==="Space"||(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();cmd.focus()}else if(e.altKey&&e.key==="h")showHome();else if(e.key==="Escape"){const m=st.open.find(l=>l.el.classList.contains("max"));if(!home.hidden)showHome(0);else if(m)maxi(m.id);cmd.blur()}else if(e.key==="F11"){e.preventDefault();MWD.full()}});
 lanes.addEventListener("scroll",mark,{passive:true});addEventListener("resize",layout);
 function clk(){$("#clk").textContent=new Date().toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:!!cfg.h12}).replace(",","");const tt=home.querySelector(".t");if(tt)tt.textContent=new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!!cfg.h12})}setInterval(clk,15000);
 applyCfg();
 const boot=$("#boot"),start=()=>{boot.classList.add("off");if(!Q.has("nofull"))MWD.full();layoutTo(Q.get("open")?Q.get("open").split(","):resume&&resume.length?resume:C.open);if(!Q.has("nohome"))showHome(1)};
 if(Q.has("noboot")){boot.remove();start()}else{let i=0;const tick=()=>{if(i<C.boot.length){boot.innerHTML+=C.boot[i++]+"<br>";setTimeout(tick,i<C.boot.length-1?260:0)}};tick();
  boot.onclick=boot.onkeydown=e=>{if(e.type==="click"||e.key==="Enter"||e.key==="Space"||e.key===" "){boot.onclick=boot.onkeydown=null;start()}}}
 layout();
};
})();
