/* Government MWD OS: central configuration plus one feed for each kind of data the scientist shows. */
(()=>{
const {h,pad}=MWD;
const E=[[-100,46,32,20],[-98,63,26,9],[-60,-14,14,27],[-70,-46,5,11],[15,50,17,10],[22,5,20,28],[90,48,48,20],[78,22,8,10],[105,12,8,10],[135,-25,14,9],[-42,72,12,7],[-3,54,3,4],[137,36,4,7]];
const LAND=[];for(let la=-60;la<=80;la+=3)for(let lo=-180;lo<180;lo+=3)if(E.some(([x,y,a,b])=>((lo-x)/a)**2+((la-y)/b)**2<1))LAND.push([lo,la]);
const CITY=[["London",-.1,51.5],["New York",-74,40.7],["Los Angeles",-118,34],["Mexico City",-99,19.4],["São Paulo",-46.6,-23.5],["Lagos",3.4,6.5],["Cairo",31,30],["Moscow",37.6,55.7],["Delhi",77,28.6],["Beijing",116,40],["Tokyo",139.7,35.7],["Sydney",151,-33.9],["Paris",2.3,48.9]];
const R=Math.PI/180,DEC=-23*R,lit=(lo,la,sl)=>Math.sin(la*R)*Math.sin(DEC)+Math.cos(la*R)*Math.cos(DEC)*Math.cos((lo-sl)*R),sunAt=t=>(((10-t*3)%360)+540)%360-180;
const seed=s=>()=>(s=s*16807%2147483647)/2147483647,col=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function base(x,W,H,sl){const P=(lo,la)=>[(lo+180)/360*W,(90-la)/180*H];x.strokeStyle=col("--ln");x.lineWidth=1;x.beginPath();for(let i=1;i<12;i++){x.moveTo(W*i/12,0);x.lineTo(W*i/12,H)}for(let i=1;i<6;i++){x.moveTo(0,H*i/6);x.lineTo(W,H*i/6)}x.stroke();
 x.fillStyle="rgba(0,0,0,.35)";for(let la=-87;la<90;la+=6)for(let lo=-177;lo<180;lo+=6)if(lit(lo,la,sl)<0){const[p,q]=P(lo-3,la+3);x.fillRect(p,q,W/60+1,H/30+1)}
 x.fillStyle=col("--mu");LAND.forEach(([lo,la])=>{const[p,q]=P(lo,la);x.globalAlpha=lit(lo,la,sl)<0?.35:.8;x.fillRect(p,q,2,2)});x.globalAlpha=1;return P}
/* canvas feed: mk(b,L,info) returns draw(x,W,H,t) and may set draw.click(nx,ny) */
const cv=mk=>(b,L)=>{b.style.cssText="display:flex;flex-direction:column;overflow:hidden";const info=h("div","m mu inf");b.append(info);const draw=mk(b,L,info),c=h("canvas","map"),x=c.getContext("2d");b.append(c);
 let raf,live=1,t=0,last=0;c.onclick=e=>draw.click&&draw.click(e.offsetX/c.clientWidth,e.offsetY/c.clientHeight);
 const f=now=>{if(!live)return;t+=last?(now-last)/1000*MWD.speed:0;last=now;const dp=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*dp)||c.height!==Math.round(H*dp)){c.width=W*dp;c.height=H*dp}x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);x.font="12px 'IBM Plex Mono',monospace";info.textContent=draw(x,W,H,t)||"";raf=requestAnimationFrame(f)};
 raf=requestAnimationFrame(f);L.stop=()=>{live=0;cancelAnimationFrame(raf)};L.reset=()=>{t=0}};
const apps={
swarm:{label:"Night swarm",desc:"satellite, unlit hemisphere",cap:"satellite",render:cv(()=>(x,W,H,t)=>{const sl=sunAt(t),Q=base(x,W,H,sl);
 for(let la=-84;la<90;la+=6)for(let lo=-177;lo<180;lo+=6){const d=-lit(lo,la,sl);if(d>0){const v=d*(.5+.5*Math.sin(lo*.31+la*.47+t*.8)),[p,q]=Q(lo,la);x.fillStyle="rgba(229,83,75,"+v*.6+")";x.beginPath();x.arc(p,q,W/60*(.5+v*.6),0,6.3);x.fill()}}
 return"night-side concentration: "+Math.min(97,60+Math.floor(t*.5))+"% · UK: "+(lit(-2,54,sl)<0?"DARK, expect influx":"daylight")})},
radar:{label:"Radar",desc:"signatures, dormant objects",cap:"atmospheric",render:cv(()=>{const r=seed(3),B=[...Array(220)].map((_,i)=>({b:Math.sqrt(i)*2.5,a:r()*6.28,d:.15+r()*.8})),O=[...Array(7)].map(()=>({a:r()*6.28,d:.7+r()*.25}));
 return(x,W,H,t)=>{const cx=W/2,cy=H/2,Rr=Math.min(W,H)/2-10,ac=col("--ac");x.strokeStyle=col("--ln");for(let i=1;i<=4;i++){x.beginPath();x.arc(cx,cy,Rr*i/4,0,6.3);x.stroke()}x.beginPath();x.moveTo(cx-Rr,cy);x.lineTo(cx+Rr,cy);x.moveTo(cx,cy-Rr);x.lineTo(cx,cy+Rr);x.stroke();
  x.strokeStyle=ac;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t*1.6)*Rr,cy+Math.sin(t*1.6)*Rr);x.stroke();let n=0;
  B.forEach(p=>{const g=t-p.b;if(g>0&&g<8){n++;x.fillStyle="rgba(229,83,75,"+(1-g/8)+")";x.fillRect(cx+Math.cos(p.a)*Rr*p.d-2,cy+Math.sin(p.a)*Rr*p.d-2,5,5)}});
  O.forEach((o,i)=>{const d=Math.max(.12,o.d*(1-t/150)),px=cx+Math.cos(o.a)*Rr*d,py=cy+Math.sin(o.a)*Rr*d;x.strokeStyle=ac;x.beginPath();x.moveTo(px,py-6);x.lineTo(px+6,py);x.lineTo(px,py+6);x.lineTo(px-6,py);x.closePath();x.stroke();x.fillStyle=col("--mu");x.fillText("D"+(i+1)+" dormant · "+Math.round(d*400)+" km",px+10,py+4)});
  return"signatures in last 8s: "+n+" · dormant objects on approach: 7"}})},
pods:{label:"Pod comparison",desc:"orbit against ground",cap:"imagery",render:cv(()=>(x,W,H,t)=>{const ac=col("--ac"),y=H/2,w=W/2,a=Math.min(w*.35,140),b=Math.min(H*.12,46);x.strokeStyle=col("--ln");x.beginPath();x.moveTo(w,0);x.lineTo(w,H);x.stroke();x.fillStyle=col("--mu");x.fillText("ORBIT · dormant pod, satellite imagery",16,24);x.fillText("GROUND · photograph, same designation",w+16,24);
 x.strokeStyle=ac;x.lineWidth=2;x.beginPath();x.ellipse(w/2,y,a,b,-.2,0,6.3);x.stroke();x.setLineDash([4,5]);x.beginPath();x.ellipse(w/2,y,a*.86,b*.7,-.2,0,6.3);x.stroke();x.setLineDash([]);
 x.strokeStyle=col("--tx");x.lineWidth=1.5;x.beginPath();for(let i=0;i<=90;i++){const q=i/90*6.283,k=1+.05*Math.sin(q*23+t*.4);x.lineTo(w*1.5+Math.cos(q)*a*.95*k,y+Math.sin(q)*b*1.3*k)}x.closePath();x.stroke();
 x.setLineDash([2,3]);x.beginPath();x.moveTo(w*1.5-a*.95,y);x.lineTo(w*1.5+a*.95,y);x.stroke();x.setLineDash([]);x.lineWidth=1;return"unresolved: one creature, or two working together?"})},
intel:{label:"Intel map",desc:"military, missing, fatalities, reanimated",cap:"live",render:cv(b=>{const r=seed(11),on={mil:1,miss:1,fat:1,rean:1};
 const K=[["mil","military","#6FA8FF",70,0],["miss","missing","#E8A33D",160,0],["fat","fatalities","#E5534B",110,5],["rean","reanimated","#7BE0C3",45,25]].map(k=>k.concat([[...Array(k[3])].map(()=>{const c=CITY[r()*CITY.length|0];return[c[1]+(r()-.5)*8,c[2]+(r()-.5)*5]})]));
 const row=h("div","chiprow");K.forEach(k=>{const c=h("button","chip on",k[1]);c.style.borderColor=k[2];c.onclick=()=>{on[k[0]]=!on[k[0]];c.style.opacity=on[k[0]]?1:.45};row.append(c)});b.append(row);
 return(x,W,H,t)=>{const Q=base(x,W,H,sunAt(0));let s="";K.forEach(([k,n,c,N,t0,P])=>{if(!on[k])return;const m=Math.floor(N*Math.max(0,Math.min(1,(t-t0)/45)));s+=n+" "+m+"  ";x.strokeStyle=x.fillStyle=c;x.lineWidth=1.5;
   for(let i=0;i<m;i++){const[p,q]=Q(P[i][0],P[i][1]);if(k==="mil")x.fillRect(p-3,q-3,6,6);else if(k==="miss"){x.beginPath();x.arc(p,q,3,0,6.3);x.fill()}else if(k==="fat"){x.beginPath();x.moveTo(p-3,q-3);x.lineTo(p+3,q+3);x.moveTo(p+3,q-3);x.lineTo(p-3,q+3);x.stroke()}else{x.beginPath();x.arc(p,q,5,0,6.3);x.stroke()}}});return s}})},
ledger:{label:"Casualty ledger",desc:"military losses by city",cap:"confirmed",render(b,L){b.append(h("div","cap2 m","URBAN CENTRE · CONFIRMED"));let t=0;const rows=CITY.map(c=>{const r=h("div","r",`<span>${c[0]}</span><span class="k">0</span>`);b.append(r);return r.lastChild}),u=()=>{t+=MWD.speed;rows.forEach((e,i)=>e.textContent=Math.floor((20+(i*37)%90)*Math.min(1,t/60)*(1+t/200)))};u();const iv=setInterval(u,1000);L.stop=()=>clearInterval(iv);L.reset=()=>{t=0}}},
sight:{label:"Sightings",desc:"reports and pod trajectories",cap:"public reports",render:cv(()=>{const r=seed(7),P=[];for(let i=0;i<400;i++){let p;do p=LAND[r()*LAND.length|0];while(r()<.45&&lit(p[0],p[1],sunAt(0))>0);P.push({p,a:r()*6.28,w:.3+r()*.6})}
 return(x,W,H,t)=>{const Q=base(x,W,H,sunAt(0)),n=Math.min(400,3+Math.floor(t**1.7)),ac=col("--ac");for(let i=0;i<n;i++){const{p,a,w}=P[i],[px,py]=Q(p[0],p[1]);x.strokeStyle="rgba(143,152,165,.4)";x.setLineDash([3,4]);x.beginPath();for(const d of[-w,w]){x.moveTo(px,py);x.lineTo(px+Math.cos(a+d)*38,py+Math.sin(a+d)*38)}x.stroke();x.setLineDash([]);const s=i===n-1?6:3;x.fillStyle=ac;x.fillRect(px-s/2,py-s/2,s,s)}
  return"reported: "+n+" · trajectories: uncertain"}})},
pcdi:{label:"PCDI",desc:"planetary cognitive degradation index",cap:"decade",render:cv(()=>{const D=[100,98,96,93,88,79,70,60,50,41,31];return(x,W,H,t)=>{const m=44,pw=W-m*2,ph=H-m*2,n=Math.min(10,t/2),i0=Math.floor(n);x.strokeStyle=col("--ln");x.fillStyle=col("--mu");
 for(let i=0;i<=10;i++){const px=m+pw*i/10;x.beginPath();x.moveTo(px,m);x.lineTo(px,H-m);x.stroke();if(i%2==0)x.fillText(2016+i,px-14,H-m+20)}for(let v=0;v<=100;v+=25){const py=H-m-ph*v/100;x.beginPath();x.moveTo(m,py);x.lineTo(W-m,py);x.stroke();x.fillText(v,8,py+4)}
 const pts=D.slice(0,i0+1).map((v,i)=>[i,v]);let last=D[i0];if(n<10){last=D[i0]+(D[i0+1]-D[i0])*(n-i0);pts.push([n,last])}
 x.strokeStyle=col("--ac");x.lineWidth=2;x.beginPath();pts.forEach(([i,v],k)=>x[k?"lineTo":"moveTo"](m+pw*i/10,H-m-ph*v/100));x.stroke();x.lineWidth=1;if(n>4.5){x.fillStyle=col("--tx");x.fillText("low-quality content proliferates",m+pw*.4,m+16)}
 return"PCDI "+Math.round(last)+" · lower means more degraded · 2016 to 2026"}})},
evo:{label:"Evolution",desc:"transit time, adaptation, attachment",cap:"mmWave",render:cv(()=>(x,W,H,t)=>{const m=44,top=110,pw=W-m*2,ph=H-top-m,n=Math.min(12,t/2),ac=col("--ac"),mu=col("--mu");
 x.strokeStyle=mu;x.beginPath();x.arc(W-70,50,28,0,6.3);x.stroke();x.fillStyle=ac;for(let i=0;i<6;i++)x.fillRect((i*W/6+t*(40+Math.min(t,60)*3))%(W+20),46,12,8);
 x.strokeStyle=col("--ln");x.beginPath();x.moveTo(m,top);x.lineTo(m,H-m);x.lineTo(W-m,H-m);x.stroke();x.fillStyle=mu;x.fillText("years in transit",W/2-40,H-12);
 [["adaptation to Earth radiation",v=>100*(1-Math.exp(-v/4)),ac],["time to attach (years to hours)",v=>100*Math.exp(-v/3),"#E5534B"]].forEach(([nm,f,c],k)=>{x.strokeStyle=x.fillStyle=c;x.lineWidth=2;x.beginPath();for(let v=0;v<=n;v+=.1)x[v?"lineTo":"moveTo"](m+pw*v/12,H-m-ph*f(v)/100);x.stroke();x.lineWidth=1;x.fillText(nm,m+12,top+16+k*18)});
 return"the longer the transit, the better adapted the pod and the faster it attaches"})},
transfer:{label:"Host transfer",desc:"containment test",cap:"field",render:cv(()=>{const r=seed(5),Hs=[...Array(36)].map(()=>({x:.04+r()*.92,y:.06+r()*.88,s:0}));[3,10,17,24,31].forEach(i=>Hs[i].s=1);let A=[],nn=0,tr=0,T=0;const f=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const d=(x,W,H,t)=>{T=t;Hs.forEach(p=>{x.beginPath();x.arc(p.x*W,p.y*H,p.s===1?7:4,0,6.3);if(p.s===2){x.strokeStyle="#E5534B";x.stroke()}else{x.fillStyle=p.s?col("--ac"):col("--mu");x.fill()}});
  A=A.filter(a=>t-a.t<1);A.forEach(a=>{const k=t-a.t;x.strokeStyle=col("--ac");x.beginPath();x.moveTo(a.a.x*W,a.a.y*H);x.lineTo((a.a.x+(a.b.x-a.a.x)*k)*W,(a.a.y+(a.b.y-a.a.y)*k)*H);x.stroke()});return"hosts neutralised: "+nn+" · transfers: "+tr+" · reliable containment: none · click an infected host"};
 d.click=(cx,cy)=>{const c={x:cx,y:cy},p=Hs.filter(q=>q.s===1).sort((a,b)=>f(a,c)-f(b,c))[0];if(!p||f(p,c)>.06)return;p.s=2;nn++;const q=Hs.filter(z=>!z.s).sort((a,b)=>f(a,p)-f(b,p))[0];if(q){q.s=1;tr++;A.push({a:p,b:q,t:T})}};return d})},
config:{label:"Console",desc:"central configuration",cap:"central",render(b){const A=MWD.api;
 b.append(h("div","cap2 m","FEED SPEED"));[.5,1,2,4].forEach(s=>{const x=h("button","chip sp"+(MWD.speed===s?" on":""),s+"×");x.onclick=()=>{MWD.speed=s;b.querySelectorAll(".sp").forEach(e=>e.classList.remove("on"));x.classList.add("on")};b.append(x)});
 b.append(h("div","cap2 m","ALL FEEDS"));[["replay",()=>A.lanes().forEach(l=>l.reset&&l.reset())],["briefing",()=>A.layout("Briefing")],["everything",()=>A.layout("Everything")],["close feeds",()=>A.lanes().slice().forEach(l=>l.id!=="config"&&A.close(l.id))]].forEach(([n,f])=>{const x=h("button","chip",n);x.onclick=f;b.append(x)});
 b.append(h("div","cap2 m","FEEDS"));b.append(h("p","mu","Open, close and reorder every feed from Home. Replay restarts each one from zero."))}}
};
const ALL=["swarm","radar","pods","intel","ledger","sight","pcdi","evo","transfer"];
MWD.start({key:"gov",name:"MWD·GOV",apps,chips:["swarm","intel","radar","config"],open:["config","swarm"],alias:{console:"config",night:"swarm"},
 groups:[["Satellite and radar",["swarm","radar","pods"]],["Casualties and intelligence",["intel","ledger","sight"]],["Analysis",["pcdi","evo","transfer"]],["System",["config"]]],
 layouts:{Briefing:["swarm","intel","radar"],"Night watch":["swarm","sight"],Analysis:["pcdi","evo","pods"],Everything:ALL},
 boot:["<b>MWD OS · GOVERNMENT</b> 0.2","secure channel ........ ok","feeds: satellite · radar · casualty · intelligence ........ ok","configuration: central","","<b>tap to authenticate</b>"]});
})();
