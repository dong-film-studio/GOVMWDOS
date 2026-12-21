/* Government MWD OS. One shared world model feeds every screen, so the numbers always agree. */
(()=>{
const {h,pad}=MWD;
const E=[[-100,46,32,20],[-98,63,26,9],[-60,-14,14,27],[-70,-46,5,11],[15,50,17,10],[22,5,20,28],[90,48,48,20],[78,22,8,10],[105,12,8,10],[135,-25,14,9],[-42,72,12,7],[-3,54,3,4],[137,36,4,7]];
const LAND=[];for(let la=-60;la<=80;la+=3)for(let lo=-180;lo<180;lo+=3)if(E.some(([x,y,a,b])=>((lo-x)/a)**2+((la-y)/b)**2<1))LAND.push([lo,la]);
const CITY=[["London",-.1,51.5,"United Kingdom",.5],["New York",-74,40.7,"United States",.1],["Los Angeles",-118,34,"United States",.08],["Mexico City",-99,19.4,"Mexico",.2],["São Paulo",-46.6,-23.5,"Brazil",.12],["Lagos",3.4,6.5,"Nigeria",.12],["Cairo",31,30,"Egypt",.2],["Moscow",37.6,55.7,"Russia",.12],["Delhi",77,28.6,"India",.06],["Beijing",116,40,"China",.03],["Tokyo",139.7,35.7,"Japan",.15],["Sydney",151,-33.9,"Australia",.2],["Paris",2.3,48.9,"France",.2],["Chicago",-87.6,41.9,"United States",.06],["Houston",-95,29.8,"United States",.05],["Toronto",-79.4,43.7,"Canada",.2],["Bogotá",-74,4.7,"Colombia",.2],["Buenos Aires",-58.4,-34.6,"Argentina",.3],["Lima",-77,-12,"Peru",.3],["Johannesburg",28,-26,"South Africa",.15],["Nairobi",36.8,-1.3,"Kenya",.2],["Istanbul",29,41,"Turkey",.2],["Berlin",13.4,52.5,"Germany",.1],["Mumbai",72.8,19,"India",.05],["Shanghai",121.5,31.2,"China",.04],["Jakarta",106.8,-6.2,"Indonesia",.1],["Seoul",127,37.5,"South Korea",.25],["Manila",121,14.6,"Philippines",.15]];
const R=Math.PI/180,DEC=-23*R,lit=(lo,la,sl)=>Math.sin(la*R)*Math.sin(DEC)+Math.cos(la*R)*Math.cos(DEC)*Math.cos((lo-sl)*R);
const seed=s=>()=>(s=s*16807%2147483647)/2147483647,col=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function base(x,W,H,sl){const P=(lo,la)=>[(lo+180)/360*W,(90-la)/180*H];x.strokeStyle=col("--ln");x.lineWidth=1;x.beginPath();for(let i=1;i<12;i++){x.moveTo(W*i/12,0);x.lineTo(W*i/12,H)}for(let i=1;i<6;i++){x.moveTo(0,H*i/6);x.lineTo(W,H*i/6)}x.stroke();
 x.fillStyle="rgba(0,0,0,.35)";for(let la=-87;la<90;la+=6)for(let lo=-177;lo<180;lo+=6)if(lit(lo,la,sl)<0){const[p,q]=P(lo-3,la+3);x.fillRect(p,q,W/60+1,H/30+1)}
 x.fillStyle=col("--mu");LAND.forEach(([lo,la])=>{const[p,q]=P(lo,la);x.globalAlpha=lit(lo,la,sl)<0?.35:.8;x.fillRect(p,q,2,2)});x.globalAlpha=1;return P}
/* ---------- the world model ----------
 8.3B people. Each country is capped at 75% missing or dead. About 3.0B are involved when the scientist calls (T+0),
 5.0B ten minutes later. The UK is still in daylight and has only a few hundred cases. */
const WORLD=8.3e9,CAP=.75,CALL=3.0e9,AT10=5.0e9;
const C0=[["China",1410,.72,1.2],["India",1430,.45,1],["United States",340,.2,1.5],["Indonesia",277,.55,1],["Pakistan",240,.2,.8],["Nigeria",224,.06,.5],["Brazil",216,.15,1],["Bangladesh",173,.5,1],["Russia",144,.15,.6],["Mexico",129,.4,1.5],["Japan",124,.7,1.1],["Ethiopia",126,.05,.5],["Philippines",117,.65,1.1],["Egypt",112,.04,.4],["DR Congo",102,.04,.5],["Vietnam",100,.6,1.1],["Iran",89,.06,.5],["Turkey",85,.02,.4],["Germany",84,5e-6,.3],["Thailand",72,.5,1],["United Kingdom",68,4.4e-6,.25],["France",68,1.3e-5,.3],["Italy",59,8e-6,.3],["South Africa",60,.03,.4],["Tanzania",67,.03,.5],["Kenya",55,.03,.5],["Colombia",52,.35,1.4],["South Korea",52,.68,1.1],["Spain",48,6e-6,.3],["Argentina",46,.1,1],["Canada",40,.2,1.5],["Poland",38,6e-6,.3],["Peru",34,.35,1.4],["Australia",26,.6,1.1]];
C0.push(["Rest of world",8300-C0.reduce((a,c)=>a+c[1],0),.15,.7]);
const CT=C0.map(([n,p,f,w])=>({n,pop:p*1e6,f0:f,w})),BIG=CT.filter(c=>c.f0>.01),TINY=CT.filter(c=>c.f0<=.01);
{const ti=TINY.reduce((a,c)=>a+c.pop*c.f0,0),bi=BIG.reduce((a,c)=>a+c.pop*c.f0,0),s=(CALL-ti)/bi;BIG.forEach(c=>c.f0=Math.min(.74,c.f0*s))}
const frac=(c,ts,K)=>CAP/(1+(CAP/c.f0-1)*Math.exp(-K*c.w*ts)),tot=(ts,K)=>CT.reduce((a,c)=>a+c.pop*frac(c,ts,K),0);
let lo0=0,hi0=.05;for(let i=0;i<50;i++){const m=(lo0+hi0)/2;tot(600,m)<AT10?lo0=m:hi0=m}const KK=(lo0+hi0)/2;
const world=ts=>{let I=0;const rows=CT.map(c=>{const v=c.pop*frac(c,ts,KK);I+=v;return{n:c.n,pop:c.pop,I:v}}),D=.42*I;return{rows,I,M:.58*I,D,R:.3*D,mil:.008*D,by:Object.fromEntries(rows.map(r=>[r.n,r]))}};
const G=MWD.G={t:0};{let lf=performance.now();const tk=n=>{G.t+=Math.min(1,(n-lf)/1000)*MWD.speed;lf=n;requestAnimationFrame(tk)};requestAnimationFrame(tk)}
/* ---------- helpers ---------- */
const LIVE_SUN=20,sunH=T=>(((LIVE_SUN-T*15)%360)+540)%360-180,wrap=lo=>((lo+540)%360+360)%360-180,NC=60,NR=30;
const big=n=>Math.floor(n).toLocaleString("en-GB"),fmt=n=>n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?Math.round(n/1e3)+"K":Math.round(n)+"";
const expose=(Ex,T,dh)=>{for(let j=0;j<NR;j++)for(let i=0;i<NC;i++)if(lit(-177+6*i,-87+6*j,sunH(T))<0)Ex[j*NC+i]+=dh};
const pre=()=>{const Ex=new Float32Array(NC*NR);for(let T=-4.4;T<0;T+=.2)expose(Ex,T,.2);return Ex};
const field=(sd,n)=>{const r=seed(sd),a=[];while(a.length<n){let lo,la,q=r();if(q<.5){const c=CITY[r()*CITY.length|0];lo=c[1]+(r()+r()+r()-1.5)*14;la=c[2]+(r()+r()+r()-1.5)*8}else if(q<.93){const p=LAND[r()*LAND.length|0];lo=p[0]+(r()-.5)*4;la=p[1]+(r()-.5)*4}else{lo=r()*360-180;la=r()*120-60}
 lo=wrap(lo);la=Math.max(-80,Math.min(80,la));if(r()<(lit(lo,la,LIVE_SUN)<0?1:.12))a.push([lo,la,r()])}return a};
const PT=(()=>{const r=seed(21),a=[];for(let i=0;i<8000;i++){let lo,la,q=r();if(q<.55){const c=CITY[r()*CITY.length|0];lo=c[1]+(r()+r()+r()-1.5)*16;la=c[2]+(r()+r()+r()-1.5)*9}else if(q<.93){const p=LAND[r()*LAND.length|0];lo=p[0]+(r()-.5)*3;la=p[1]+(r()-.5)*3}else{lo=r()*360-180;la=r()*140-70}a.push({lo:wrap(lo),la:Math.max(-85,Math.min(85,la)),r:r()})}return a})();
function hud(x,label,val,y){x.save();x.font="500 26px 'IBM Plex Mono',monospace";const w=Math.max(x.measureText(val).width,label.length*7)+20;x.fillStyle="rgba(0,0,0,.6)";x.fillRect(8,y-16,w,58);x.fillStyle=col("--mu");x.font="11px 'IBM Plex Mono',monospace";x.fillText(label,16,y);x.fillStyle=col("--tx");x.font="500 26px 'IBM Plex Mono',monospace";x.fillText(val,16,y+26);x.restore()}
const POD=new Image(),SCAN=new Image();let podOK=0,scanOK=0;POD.onload=()=>podOK=1;SCAN.onload=()=>scanOK=1;POD.src="assets/pod.png";SCAN.src="assets/pod-scan.png";
function podShape(x,cx,cy,w,hh,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);if(podOK){const r=POD.naturalWidth/POD.naturalHeight,dw=Math.min(w,hh*r),dh=dw/r;x.drawImage(POD,-dw/2,-dh/2,dw,dh)}else{x.strokeStyle=col("--ac");x.lineWidth=1.5;x.beginPath();x.ellipse(0,0,w/2,hh/2,0,0,6.3);x.stroke()}x.restore()}
/* canvas feed: mk(b,L,info) returns draw(x,W,H,t) and may set draw.click(nx,ny) */
const cv=mk=>(b,L)=>{b.style.cssText="display:flex;flex-direction:column;overflow:hidden";const info=h("div","m mu inf");b.append(info);const draw=mk(b,L,info),c=h("canvas","map"),x=c.getContext("2d");b.append(c);
 let raf,live=1,t=0,last=0;c.onclick=e=>draw.click&&draw.click(e.offsetX/c.clientWidth,e.offsetY/c.clientHeight);
 const f=now=>{if(!live)return;if(document.hidden){last=0;raf=requestAnimationFrame(f);return}t+=last?Math.min(1,(now-last)/1000)*MWD.speed:0;last=now;const dp=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*dp)||c.height!==Math.round(H*dp)){c.width=W*dp;c.height=H*dp}x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);x.font="12px 'IBM Plex Mono',monospace";info.textContent=draw(x,W,H,t)||"";raf=requestAnimationFrame(f)};
 raf=requestAnimationFrame(f);L.stop=()=>{live=0;cancelAnimationFrame(raf)};L.reset=()=>{t=0}};
const apps={
swarm:{label:"Night swarm",desc:"satellite, live and predicted",cap:"satellite",render:cv((b,L,info)=>{let mode=0,T=0,Ex=pre(),last=0;const row=h("div","chiprow");
 [["Live",0],["Predicted",1]].forEach(([n,m])=>{const c=h("button","chip"+(m?"":" on"),n);c.onclick=()=>{mode=m;T=0;Ex=pre();[...row.children].forEach(e=>e.classList.remove("on"));c.classList.add("on")};row.append(c)});b.append(row);
 return(x,W,H,t)=>{if(t<last){T=0;Ex=pre()}const dh=(t-last)*(mode?.24:1/3600);last=t;T+=dh;expose(Ex,T,dh);const sl=sunH(T),Q=base(x,W,H,sl);
  x.globalCompositeOperation="lighter";x.fillStyle="rgba(255,96,64,.55)";
  for(const p of PT){const i=Math.floor((p.lo+180)/6)%NC,j=Math.max(0,Math.min(NR-1,Math.floor((p.la+90)/6)));if(p.r<1-Math.exp(-Ex[j*NC+i]/3)){const[a,c]=Q(p.lo,p.la);x.fillRect(a,c,2,2)}}
  x.globalCompositeOperation="source-over";let cov=0;for(let k=0;k<Ex.length;k++)if(Ex[k]>3)cov++;
  const dk=lit(-2,54,sl)<0;let dark=0;if(!dk)for(let k=.1;k<30;k+=.1)if(lit(-2,54,sunH(T+k))<0){dark=k;break}
  const Wd=world(G.t+(mode?T*3600:0));hud(x,"ENTITIES DETECTED · GLOBAL",big(Wd.I*1.04),26);
  return(mode?"PREDICTED · +"+Math.floor(T)+"h":"LIVE")+" · UK: "+(dk?"DARK, swarm arriving":"daylight"+(dark?", dark in "+Math.floor(dark)+"h "+Math.round(dark%1*60)+"m":""))+" · involved: "+(Wd.I/WORLD*100).toFixed(1)+"% of humanity"}})},
radar:{label:"Radar",desc:"signatures, dormant objects",cap:"atmospheric",render:cv(()=>{const r=seed(3),N=4200,B=[...Array(N)].map((_,i)=>({b:22*Math.pow(i/N,.6),a:r()*6.283,d:Math.sqrt(r())*.97})),O=[...Array(60)].map(()=>({a:r()*6.283,d:.55+r()*.4}));
 return(x,W,H,t)=>{const cx=W/2,cy=H/2+34,Rr=Math.min(W,H-80)/2-6,ac=col("--ac");x.strokeStyle=col("--ln");for(let i=1;i<=4;i++){x.beginPath();x.arc(cx,cy,Rr*i/4,0,6.3);x.stroke()}x.beginPath();x.moveTo(cx-Rr,cy);x.lineTo(cx+Rr,cy);x.moveTo(cx,cy-Rr);x.lineTo(cx,cy+Rr);x.stroke();
  x.strokeStyle=ac;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t*2.2)*Rr,cy+Math.sin(t*2.2)*Rr);x.stroke();
  x.fillStyle="#FF5A4A";B.forEach(p=>{const g=t+6-p.b;if(g<0)return;const ph=g%9;if(ph>7)return;const a=p.a+Math.floor(g/9)*1.7;x.globalAlpha=1-ph/7;x.fillRect(cx+Math.cos(a)*Rr*p.d-1,cy+Math.sin(a)*Rr*p.d-1,3,3)});x.globalAlpha=1;
  O.forEach((o,i)=>{const d=Math.max(.1,o.d*(1-t/200)),px=cx+Math.cos(o.a)*Rr*d,py=cy+Math.sin(o.a)*Rr*d;podShape(x,px,py,20,14,o.a);if(i<6){x.fillStyle=col("--mu");x.fillText("D"+(i+1)+" dormant · "+Math.round(d*400)+" km",px+13,py+4)}});
  const Wd=world(G.t),Wn=world(G.t+1),dorm=2.6e9*Math.exp(-G.t/900);
  hud(x,"CONTACTS TRACKED",big(Wd.I*1.04+dorm),22);hud(x,"DORMANT OBJECTS ON APPROACH",big(dorm),82);
  return"new contacts per second: "+big((Wn.I-Wd.I)*1.04)}})},
pods:{label:"Pod comparison",desc:"lidar scan against ground",cap:"imagery",render:cv(()=>(x,W,H,t)=>{const w=W/2,y=H/2,mu=col("--mu");x.strokeStyle=col("--ln");x.beginPath();x.moveTo(w,0);x.lineTo(w,H);x.stroke();x.fillStyle=mu;x.fillText("ORBIT · LEO-OBS-7 lidar scan, dormant pod",16,24);x.fillText("GROUND · photograph, same designation",w+16,24);
 if(scanOK){const sc=Math.min((w-32)/SCAN.naturalWidth,(H-90)/SCAN.naturalHeight),dw=SCAN.naturalWidth*sc,dh=SCAN.naturalHeight*sc,ox=w/2-dw/2,oy=y-dh/2+12;x.drawImage(SCAN,ox,oy,dw,dh);const sy=oy+((t*50)%dh);x.strokeStyle="rgba(120,255,160,.35)";x.lineWidth=1;x.beginPath();x.moveTo(ox,sy);x.lineTo(ox+dw,sy);x.stroke()}else podShape(x,w/2,y,Math.min(w*.8,300),Math.min(H*.45,240),-.15);
 const a=Math.min(w*.33,130),b=Math.min(H*.15,60);x.strokeStyle=col("--tx");x.lineWidth=1.5;x.beginPath();for(let i=0;i<=90;i++){const q=i/90*6.283,m=1+.05*Math.sin(q*23+t*.4);x.lineTo(w*1.5+Math.cos(q)*a*.95*m,y+Math.sin(q)*b*1.3*m)}x.closePath();x.stroke();
 x.setLineDash([2,3]);x.beginPath();x.moveTo(w*1.5-a*.95,y);x.lineTo(w*1.5+a*.95,y);x.stroke();x.setLineDash([]);x.lineWidth=1;return"unresolved: one creature, or two working together?"})},
intel:{label:"Intel map",desc:"missing, fatalities, reanimated, military",cap:"live",render:cv(b=>{const on={miss:1,fat:1,rean:1,mil:1},K=[["miss","missing","#E8A33D",7000,"M",.58*6.2e9],["fat","fatalities","#E5534B",5000,"D",.42*6.2e9],["rean","reanimated","#7BE0C3",2200,"R",.126*6.2e9],["mil","military","#6FA8FF",1800,"mil",.00336*6.2e9]].map((k,i)=>k.concat([field(40+i,k[3])]));
 const row=h("div","chiprow");K.forEach(k=>{const c=h("button","chip on",k[1]);c.style.borderColor=k[2];c.onclick=()=>{on[k[0]]=!on[k[0]];c.style.opacity=on[k[0]]?1:.45};row.append(c)});b.append(row);
 return(x,W,H,t)=>{const Q=base(x,W,H,sunH(0)),Wd=world(G.t);let s="",hv=0;x.globalCompositeOperation="lighter";x.globalAlpha=.85;
  K.forEach(([k,n,c,N,key,ref,P])=>{if(!on[k])return;const v=Wd[key],m=Math.floor(N*Math.min(1,v/ref));if(k==="miss"||k==="fat")hv+=v;s+=n+" "+fmt(v)+"   ";x.fillStyle=x.strokeStyle=c;
   for(let i=0;i<m;i++){const[p,q]=Q(P[i][0],P[i][1]);if(k==="rean"){x.beginPath();x.arc(p,q,3,0,6.3);x.stroke()}else x.fillRect(p-1,q-1,k==="mil"?3:2,k==="mil"?3:2)}});
  x.globalAlpha=1;x.globalCompositeOperation="source-over";hud(x,"MISSING + FATAL · SHOWN",big(hv),24);return s}})},
ledger:{label:"Casualty ledger",desc:"military losses by city",cap:"confirmed",render(b,L){b.append(h("div","cap2 m","GLOBAL MILITARY CASUALTIES"));const tt=h("div","cd m","0");b.append(tt,h("div","cap2 m","BY URBAN CENTRE"));
 const rows=CITY.map(c=>{const r=h("div","r",`<span>${c[0]}</span><span class="k">0</span>`);b.append(r);return r.lastChild}),oth=h("div","r","<span>Elsewhere</span><span class='k'>0</span>");b.append(oth);
 const u=()=>{const Wd=world(G.t);let s=0;rows.forEach((e,i)=>{const c=CITY[i],v=Wd.by[c[3]].I*.42*.008*c[4];s+=v;e.textContent=big(v)});tt.textContent=big(Wd.mil);oth.lastChild.textContent=big(Math.max(0,Wd.mil-s))};u();const iv=setInterval(u,500);L.stop=()=>clearInterval(iv)}},
regions:{label:"Regional totals",desc:"by country, capped at 75%",cap:"by country",render(b,L){const tot=h("div","cd m","0"),order=CT.map(c=>c.n),w0=world(0).by;order.sort((a,c)=>w0[c].I-w0[a].I);
 b.append(h("div","cap2 m","WORLD INVOLVED · POPULATION 8.30B"),tot,h("div","cap2 m","BY COUNTRY · INVOLVED · SHARE OF POPULATION"));const el={};order.forEach(n=>{const r=h("div","r",`<span>${n}</span><span class="k"></span>`);b.append(r);el[n]=r.lastChild});
 const u=()=>{const Wd=world(G.t);tot.textContent=big(Wd.I);order.forEach(n=>{const r=Wd.by[n],f=r.I/r.pop;el[n].textContent=(r.I<1e6?big(r.I):fmt(r.I))+" · "+(f*100).toFixed(f<1e-4?5:1)+"%"+(f>=.7495?" · CAP":"")})};u();const iv=setInterval(u,500);L.stop=()=>clearInterval(iv)}},
sight:{label:"Sightings",desc:"reports and pod trajectories",cap:"public reports",render:cv(()=>{const P=field(77,12000);return(x,W,H,t)=>{const Wd=world(G.t),Q=base(x,W,H,sunH(0)),n=Math.floor(12000*Math.min(1,Wd.I*1.15/6.2e9)),m=Math.min(n,260);
  x.strokeStyle="rgba(143,152,165,.35)";x.setLineDash([3,4]);x.beginPath();for(let i=0;i<m;i++){const[p,q]=Q(P[i][0],P[i][1]),a=P[i][2]*6.283;for(const d of[-.5,.5]){x.moveTo(p,q);x.lineTo(p+Math.cos(a+d)*38,q+Math.sin(a+d)*38)}}x.stroke();x.setLineDash([]);
  x.globalCompositeOperation="lighter";x.fillStyle=col("--ac");for(let i=0;i<n;i++){const[p,q]=Q(P[i][0],P[i][1]);x.fillRect(p-1,q-1,2,2)}x.globalCompositeOperation="source-over";
  hud(x,"REPORTS RECEIVED",big(Wd.I*.9),24);return"most reports from the dark hemisphere · trajectories: uncertain"}})},
pcdi:{label:"PCDI",desc:"planetary cognitive degradation index",cap:"decade",render:cv(()=>{const D=[100,98,96,93,88,79,70,60,50,41,31];return(x,W,H,t)=>{const m=44,pw=W-m*2,ph=H-m*2,n=Math.min(10,t/2),i0=Math.floor(n);x.strokeStyle=col("--ln");x.fillStyle=col("--mu");
 for(let i=0;i<=10;i++){const px=m+pw*i/10;x.beginPath();x.moveTo(px,m);x.lineTo(px,H-m);x.stroke();if(i%2==0)x.fillText(2016+i,px-14,H-m+20)}for(let v=0;v<=100;v+=25){const py=H-m-ph*v/100;x.beginPath();x.moveTo(m,py);x.lineTo(W-m,py);x.stroke();x.fillText(v,8,py+4)}
 const pts=D.slice(0,i0+1).map((v,i)=>[i,v]);let last=D[i0];if(n<10){last=D[i0]+(D[i0+1]-D[i0])*(n-i0);pts.push([n,last])}
 x.strokeStyle=col("--ac");x.lineWidth=2;x.beginPath();pts.forEach(([i,v],k)=>x[k?"lineTo":"moveTo"](m+pw*i/10,H-m-ph*v/100));x.stroke();x.lineWidth=1;if(n>4.5){x.fillStyle=col("--tx");x.fillText("low-quality content proliferates",m+pw*.4,m+16)}
 return"PCDI "+Math.round(last)+" · lower means more degraded · 2016 to 2026"}})},
evo:{label:"Evolution",desc:"transit time, adaptation, attachment",cap:"mmWave",render:cv(()=>(x,W,H,t)=>{const m=44,top=110,pw=W-m*2,ph=H-top-m,n=Math.min(12,t/2),ac=col("--ac"),mu=col("--mu");
 x.strokeStyle=mu;x.beginPath();x.arc(W-70,50,28,0,6.3);x.stroke();x.fillStyle=ac;for(let i=0;i<6;i++)podShape(x,(i*W/6+t*(40+Math.min(t,60)*3))%(W+20),50,20,12,0);
 x.strokeStyle=col("--ln");x.beginPath();x.moveTo(m,top);x.lineTo(m,H-m);x.lineTo(W-m,H-m);x.stroke();x.fillStyle=mu;x.fillText("years in transit",W/2-40,H-12);
 [["adaptation to Earth radiation",v=>100*(1-Math.exp(-v/4)),ac],["time to attach (years to hours)",v=>100*Math.exp(-v/3),"#E5534B"]].forEach(([nm,f,c],k)=>{x.strokeStyle=x.fillStyle=c;x.lineWidth=2;x.beginPath();for(let v=0;v<=n;v+=.1)x[v?"lineTo":"moveTo"](m+pw*v/12,H-m-ph*f(v)/100);x.stroke();x.lineWidth=1;x.fillText(nm,m+12,top+16+k*18)});
 return"the longer the transit, the better adapted the pod and the faster it attaches"})},
transfer:{label:"Host transfer",desc:"containment test",cap:"field",render:cv(()=>{const r=seed(5),Hs=[...Array(36)].map(()=>({x:.04+r()*.92,y:.06+r()*.88,s:0}));[3,10,17,24,31].forEach(i=>Hs[i].s=1);let A=[],nn=0,tr=0,T=0;const f=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const d=(x,W,H,t)=>{T=t;Hs.forEach(p=>{x.beginPath();x.arc(p.x*W,p.y*H,p.s===1?7:4,0,6.3);if(p.s===2){x.strokeStyle="#E5534B";x.stroke()}else{x.fillStyle=p.s?col("--ac"):col("--mu");x.fill()}});
  A=A.filter(a=>t-a.t<1);A.forEach(a=>{const k=t-a.t;x.strokeStyle=col("--ac");x.beginPath();x.moveTo(a.a.x*W,a.a.y*H);x.lineTo((a.a.x+(a.b.x-a.a.x)*k)*W,(a.a.y+(a.b.y-a.a.y)*k)*H);x.stroke()});return"infected hosts worldwide: "+big(world(G.t).I)+" · hosts neutralised: "+nn+" · transfers: "+tr+" · reliable containment: none · click an infected host"};
 d.click=(cx,cy)=>{const c={x:cx,y:cy},p=Hs.filter(q=>q.s===1).sort((a,b)=>f(a,c)-f(b,c))[0];if(!p||f(p,c)>.06)return;p.s=2;nn++;const q=Hs.filter(z=>!z.s).sort((a,b)=>f(a,p)-f(b,p))[0];if(q){q.s=1;tr++;A.push({a:p,b:q,t:T})}};return d})},
config:{label:"Console",desc:"central configuration",cap:"central",render(b,L){const A=MWD.api,clk=h("div","cd m","T+00:00"),chips=(t,items)=>{b.append(h("div","cap2 m",t));items.forEach(([n,f,on])=>{const x=h("button","chip"+(on?" on":""),n);x.onclick=()=>f(x);b.append(x)})};
 const u=()=>{const s=Math.floor(MWD.G.t);clk.textContent="T+"+pad(Math.floor(s/60))+":"+pad(s%60)};u();const iv=setInterval(u,250);L.stop=()=>clearInterval(iv);b.append(h("div","cap2 m","SCENARIO CLOCK, SINCE THE CALL"),clk);
 chips("JUMP TO",[["start of call",()=>MWD.G.t=0],["+5 min",()=>MWD.G.t=300],["+10 min",()=>MWD.G.t=600]]);
 chips("SPEED",[["pause",x=>sp(x,0),MWD.speed===0],["0.5×",x=>sp(x,.5),MWD.speed===.5],["1×",x=>sp(x,1),MWD.speed===1],["2×",x=>sp(x,2),MWD.speed===2],["4×",x=>sp(x,4),MWD.speed===4]]);
 function sp(x,s){MWD.speed=s;b.querySelectorAll(".chip").forEach(e=>{if(/^(pause|[\d.]+×)$/.test(e.textContent))e.classList.remove("on")});x.classList.add("on")}
 chips("ALL FEEDS",[["replay",()=>{MWD.G.t=0;A.lanes().forEach(l=>l.reset&&l.reset())}],["briefing",()=>A.layout("Briefing")],["everything",()=>A.layout("Everything")],["close feeds",()=>A.lanes().slice().forEach(l=>l.id!=="config"&&A.close(l.id))]]);
 b.append(h("p","mu","At T+0 about 3.0 billion people are involved. Ten minutes later, about 5.0 billion. No country goes above 75% of its population."))}}
};
Object.entries({swarm:"swarm",radar:"radar",pods:"pods",intel:"map",ledger:"list",regions:"chart",sight:"eye",pcdi:"chart",evo:"wave",transfer:"bolt",config:"settings"}).forEach(([k,g])=>apps[k].glyph=g);
const ALL=["swarm","radar","pods","intel","ledger","regions","sight","pcdi","evo","transfer"];
MWD.start({key:"gov",name:"MWD·GOV",apps,chips:["swarm","intel","radar","config"],open:["config","swarm"],alias:{console:"config",night:"swarm",countries:"regions"},
 groups:[["Satellite and radar",["swarm","radar","pods"]],["Casualties and intelligence",["intel","ledger","regions","sight"]],["Analysis",["pcdi","evo","transfer"]],["System",["config"]]],
 layouts:{Briefing:["swarm","intel","radar"],"Night watch":["swarm","sight"],"Country view":["regions","ledger","intel"],Analysis:["pcdi","evo","pods"],Everything:ALL},
 boot:["<b>MWD OS · GOVERNMENT</b> 0.5","secure channel ........ ok","feeds: satellite · radar · casualty · intelligence ........ ok","configuration: central","","<b>tap to authenticate</b>"]});
})();
