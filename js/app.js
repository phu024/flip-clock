/* Flip Clock app. Icons: Lucide (ISC). */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const pad=n=>String(n).padStart(2,'0');
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={/* Icons: Lucide (https://lucide.dev), ISC License */
clock:"<circle cx='12' cy='12' r='10'/> <path d='M12 6v6l4 2'/>",
study:"<path d='M5 22h14'/> <path d='M5 2h14'/> <path d='M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22'/> <path d='M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2'/>",
timer:"<line x1='10' x2='14' y1='2' y2='2'/> <line x1='12' x2='15' y1='14' y2='11'/> <circle cx='12' cy='14' r='8'/>",
stopwatch:"<path d='M12 10v2.2l1.6 1'/> <path d='m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05'/> <path d='m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05'/> <circle cx='12' cy='12' r='6'/>",
countdown:"<path d='M16 2v3'/> <path d='M17 15.5v1.7l1 .625'/> <path d='M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935'/> <path d='M3 9h9.873'/> <path d='M8 2v3'/> <circle cx='17' cy='17' r='5'/>",
alarm:"<circle cx='12' cy='13' r='8'/> <path d='M12 9v4l2 2'/> <path d='M5 3 2 6'/> <path d='m22 6-3-3'/> <path d='M6.38 18.7 4 21'/> <path d='M17.64 18.67 20 21'/>",
sun:"<circle cx='12' cy='12' r='4'/> <path d='M12 2v2'/> <path d='M12 20v2'/> <path d='m4.93 4.93 1.41 1.41'/> <path d='m17.66 17.66 1.41 1.41'/> <path d='M2 12h2'/> <path d='M20 12h2'/> <path d='m6.34 17.66-1.41 1.41'/> <path d='m19.07 4.93-1.41 1.41'/>",
moon:"<path d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'/>",
gear:"<path d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'/> <circle cx='12' cy='12' r='3'/>",
fs:"<path d='M8 3H5a2 2 0 0 0-2 2v3'/> <path d='M21 8V5a2 2 0 0 0-2-2h-3'/> <path d='M3 16v3a2 2 0 0 0 2 2h3'/> <path d='M16 21h3a2 2 0 0 0 2-2v-3'/>",
reset:"<path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'/> <path d='M3 3v5h5'/>",
skip:"<path d='M21 4v16'/> <path d='M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z'/>",
play:"<path d='M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z'/>",
pause:"<rect x='14' y='3' width='5' height='18' rx='1'/> <rect x='5' y='3' width='5' height='18' rx='1'/>",
plus:"<path d='M5 12h14'/> <path d='M12 5v14'/>",
pencil:"<path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'/> <path d='m15 5 4 4'/>",
x:"<path d='M18 6 6 18'/> <path d='m6 6 12 12'/>",
check:"<path d='M20 6 9 17l-5-5'/>",
chart:"<path d='M5 21v-6'/> <path d='M12 21V3'/> <path d='M19 21V9'/>",
work:"<path d='M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'/> <rect width='20' height='14' x='2' y='6' rx='2'/>",
cup:"<path d='M10 2v2'/> <path d='M14 2v2'/> <path d='M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'/> <path d='M6 2v2'/>",
lounge:"<path d='M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3'/> <path d='M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z'/> <path d='M4 18v2'/> <path d='M20 18v2'/> <path d='M12 4v9'/>",
cal:"<path d='M8 2v3'/> <path d='M16 2v3'/> <rect x='3' y='3' width='18' height='18' rx='2'/> <path d='M3 9h18'/>",
party:"<path d='M10 2.015a3 3 0 0 1 .836 3.216'/> <path d='M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2'/> <path d='M15 2h.01'/> <path d='M21 16h.01'/> <path d='M22 11.764a3 3 0 0 0-4.246.247'/> <path d='M22 7h.01'/> <path d='M3.828 15.828 8.13 20.13'/> <path d='m5.46 11.462 7.001 7'/> <path d='M6 3h.01'/> <path d='M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z'/>",
bolt:"<path d='M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z'/>",
moon2:"<path d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'/>",
noon:"<circle cx='12' cy='12' r='4'/> <path d='M12 2v2'/> <path d='M12 20v2'/> <path d='m4.93 4.93 1.41 1.41'/> <path d='m17.66 17.66 1.41 1.41'/> <path d='M2 12h2'/> <path d='M20 12h2'/> <path d='m6.34 17.66-1.41 1.41'/> <path d='m19.07 4.93-1.41 1.41'/>",
eve:"<path d='M12 9V3'/> <path d='m15 6-3 3-3-3'/> <path d='M16 17a4 4 0 0 0-8 0'/> <path d='m19.07 9.93-1.41 1.41'/> <path d='M2 17h2'/> <path d='M20 17h2'/> <path d='M22 21H2'/> <path d='m4.93 9.93 1.41 1.41'/>",
pin:"<path d='M20 6 9 17l-5-5'/>",
trash:"<path d='M10 11v6'/> <path d='M14 11v6'/> <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'/> <path d='M3 6h18'/> <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'/>",
share:"<path d='M12 2v13'/> <path d='m16 6-4-4-4 4'/> <path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'/>",
minus:"<path d='M5 12h14'/>",
headphones:"<path d='M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'/>",
keyboard:"<path d='M10 8h.01'/> <path d='M12 12h.01'/> <path d='M14 8h.01'/> <path d='M16 12h.01'/> <path d='M18 8h.01'/> <path d='M6 8h.01'/> <path d='M7 16h10'/> <path d='M8 12h.01'/> <rect width='20' height='16' x='2' y='4' rx='2'/>",
vol:"<path d='M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z'/> <path d='M16 9a5 5 0 0 1 0 6'/> <path d='M19.364 18.364a9 9 0 0 0 0-12.728'/>",
rain:"<path d='M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242'/> <path d='M16 14v6'/> <path d='M8 14v6'/> <path d='M12 16v6'/>",
waves:"<path d='M2 12q2.5 2 5 0t5 0 5 0 5 0'/> <path d='M2 19q2.5 2 5 0t5 0 5 0 5 0'/> <path d='M2 5q2.5 2 5 0t5 0 5 0 5 0'/>",
noise:"<path d='M2 10v3'/> <path d='M6 6v11'/> <path d='M10 3v18'/> <path d='M14 8v7'/> <path d='M18 5v13'/> <path d='M22 10v3'/>",
off:"<path d='M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z'/> <path d='m16.5 14.5 5-5'/> <path d='m16.5 9.5 5 5'/>"
};
const I=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* ---------------- state ---------------- */
const SDEF={hc:'',amb:'off',ambVol:40,ambAuto:true,accent:'',wake:true,notify:false,chime:false,speak:false,dim:false,dimFrom:22,dimTo:6,dimLvl:50,theme:'dark',flip:'simple',h24:false,sec:true,date:true,layout:'auto',size:100,radius:28,sound:'bell',vol:80,
  study:{work:25,short:5,long:15,every:4,goal:8,beep:true,tick:false,autoBreak:false,autoWork:false,autoCheck:true}};
const DDEF={mydates:[],timers:[],page:'clock',st:{mode:'work',run:false,end:0,rem:null,cycle:0,task:null},tasks:[],hist:{},
  tm:{sel:300,total:300000,rem:300000,run:false,end:0},sw:{run:false,start:0,acc:0,laps:[]},
  cd:{key:'',title:'',at:0,fired:0},alarms:[],snz:0,
  cities:['America/Los_Angeles','America/New_York','Europe/London','Asia/Dubai','Asia/Tokyo','Australia/Sydney'],wsel:'',wedit:false};
const load=(k,def)=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}'),o=clone(def);for(const a in x){o[a]=(o[a]&&typeof o[a]==='object'&&!Array.isArray(o[a])&&x[a]&&typeof x[a]==='object')?Object.assign(o[a],x[a]):x[a]}return o}catch(e){return clone(def)}};
let S=load('afc.s',SDEF),D=load('afc.d',DDEF);
let svT;const save=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem('afc.s',JSON.stringify(S));localStorage.setItem('afc.d',JSON.stringify(D))}catch(e){}},200)};
const LOC=()=>'en-US';
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;

/* ---------------- cities ---------------- */
const CITIES=[
['Asia/Bangkok','Bangkok','Thailand',13.75,100.5],['Asia/Tokyo','Tokyo','Japan',35.68,139.69],['Asia/Seoul','Seoul','South Korea',37.57,126.98],['Asia/Shanghai','Shanghai','China',31.23,121.47],['Asia/Hong_Kong','Hong Kong','China',22.32,114.17],['Asia/Taipei','Taipei','Taiwan',25.03,121.56],['Asia/Singapore','Singapore','Singapore',1.35,103.82],['Asia/Kuala_Lumpur','Kuala Lumpur','Malaysia',3.14,101.69],['Asia/Jakarta','Jakarta','Indonesia',-6.2,106.85],['Asia/Manila','Manila','Philippines',14.6,120.98],['Asia/Ho_Chi_Minh','Ho Chi Minh City','Vietnam',10.82,106.63],['Asia/Phnom_Penh','Phnom Penh','Cambodia',11.56,104.92],['Asia/Vientiane','Vientiane','Laos',17.97,102.6],['Asia/Yangon','Yangon','Myanmar',16.87,96.2],['Asia/Kolkata','New Delhi','India',28.61,77.21],['Asia/Kathmandu','Kathmandu','Nepal',27.72,85.32],['Asia/Dubai','Dubai','UAE',25.2,55.27],['Asia/Riyadh','Riyadh','Saudi Arabia',24.71,46.68],['Europe/Istanbul','Istanbul','Turkey',41.01,28.98],['Europe/Moscow','Moscow','Russia',55.76,37.62],['Europe/London','London','United Kingdom',51.51,-0.13],['Europe/Paris','Paris','France',48.86,2.35],['Europe/Berlin','Berlin','Germany',52.52,13.4],['Europe/Rome','Rome','Italy',41.9,12.5],['Europe/Madrid','Madrid','Spain',40.42,-3.7],['Europe/Amsterdam','Amsterdam','Netherlands',52.37,4.9],['Europe/Zurich','Zurich','Switzerland',47.37,8.54],['Africa/Cairo','Cairo','Egypt',30.04,31.24],['Africa/Lagos','Lagos','Nigeria',6.52,3.38],['Africa/Johannesburg','Johannesburg','South Africa',-26.2,28.05],['America/New_York','New York','USA',40.71,-74.01],['America/Chicago','Chicago','USA',41.88,-87.63],['America/Denver','Denver','USA',39.74,-104.99],['America/Los_Angeles','Los Angeles','USA',34.05,-118.24],['America/Toronto','Toronto','Canada',43.65,-79.38],['America/Vancouver','Vancouver','Canada',49.28,-123.12],['America/Mexico_City','Mexico City','Mexico',19.43,-99.13],['America/Sao_Paulo','São Paulo','Brazil',-23.55,-46.63],['America/Argentina/Buenos_Aires','Buenos Aires','Argentina',-34.6,-58.38],['Pacific/Honolulu','Honolulu','USA',21.31,-157.86],['Australia/Sydney','Sydney','Australia',-33.87,151.21],['Australia/Melbourne','Melbourne','Australia',-37.81,144.96],['Australia/Perth','Perth','Australia',-31.95,115.86],['Pacific/Auckland','Auckland','New Zealand',-36.85,174.76]];
const CM=Object.fromEntries(CITIES.map(c=>[c[0],c]));
let HERE='UTC';try{HERE=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch(e){}
const cname=z=>CM[z]?CM[z][1]:z.split('/').pop().replace(/_/g,' ');
const ccountry=z=>CM[z]?CM[z][2]:'';
D.cities=D.cities.filter(z=>CM[z]);
for(const k of ['hc','amb','ambVol','ambAuto','accent','wake','notify','chime','speak','dim','dimFrom','dimTo','dimLvl'])if(S[k]===undefined)S[k]=SDEF[k];
const HOME12=['America/New_York','America/Los_Angeles','America/Chicago','Europe/London','Europe/Paris','Asia/Dubai','Asia/Kolkata','Asia/Manila','Asia/Singapore','Asia/Tokyo','Australia/Sydney','America/Toronto'];
const fmts={};
function tzDate(z,now){
  const f=fmts[z]||(fmts[z]=new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}));
  const o={};for(const p of f.formatToParts(now))o[p.type]=p.value;
  return new Date(+o.year,o.month-1,+o.day,(+o.hour)%24,+o.minute,+o.second);
}
const offMin=(z,now)=>{const a=tzDate(z,now);return Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate(),a.getHours(),a.getMinutes(),a.getSeconds())-now.getTime())/900000)*15};
const utcLbl=m=>'UTC'+(m>=0?'+':'−')+Math.floor(Math.abs(m)/60)+(Math.abs(m)%60?':'+pad(Math.abs(m)%60):'');
function sunTimes(lat,lon,d){
  const rad=Math.PI/180,start=new Date(d.getFullYear(),0,0),N=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-start)/864e5);
  const g=2*Math.PI/365*(N-1);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const c=Math.cos(90.833*rad)/(Math.cos(lat*rad)*Math.cos(dec))-Math.tan(lat*rad)*Math.tan(dec);
  if(c<-1||c>1)return null;const ha=Math.acos(c)/rad;
  const base=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
  return [base+(720-4*(lon+ha)-eq)*60000,base+(720-4*(lon-ha)-eq)*60000];
}

/* ---------------- flip cards & displays ---------------- */
function mkHal(c,txt,flap){const d=document.createElement('div');d.className='hal '+c+(flap?' flap':'');const b=document.createElement('b');b.textContent=txt;d.append(b);return d}
function Flip(fc){
  const tb=fc.querySelector('.t b'),bb=fc.querySelector('.b b');let v=null,fl=null,last=0;
  const done=()=>{if(!fl)return;clearTimeout(fl.t);clearTimeout(fl.land);bb.textContent=v;fl.a.remove();fl.b.remove();fl=null};
  return{set(nv){
    if(nv===v)return;const old=v,now=performance.now(),fast=now-last<700;v=nv;last=now;
    if(old===null||document.hidden||fast){done();tb.textContent=bb.textContent=nv;return}
    done();tb.textContent=nv;bb.textContent=old;
    const a=mkHal('t',old,1),b=mkHal('b',nv,1);fc.append(a,b);
    b.addEventListener('animationend',e=>{if(e.target===b&&fl&&fl.b===b)done()});
    let land=0;if(S.flip==='pro'){const fd=parseFloat(getComputedStyle(document.body).getPropertyValue('--fd'))||260;land=setTimeout(()=>{if(fl&&fl.b===b)bb.textContent=nv},fd+fd*1.7*.55)}
    fl={a,b,t:setTimeout(done,1400),land};
  },reset(){v=null}};
}
const FC='<div class="fc"><div class="hal t"><b></b></div><div class="hal b"><b></b></div></div>';
/* spec: array of {k,wf,hf,meta,lab,sm} or 'col' */
function Display(el,spec,opt={}){
  el.classList.toggle('lab',spec.some(s=>s.lab));
  el.classList.toggle('sm-end',spec.some(s=>s.sm));
  el.innerHTML=spec.map(s=>s==='col'?'<div class="col"><i></i><i></i></div>':
    `<div class="card${s.sm?' sm':''}" data-k="${s.k}" style="--h:calc(var(--ch) * ${s.hf||1});--wf:${s.wf}">${FC}${s.meta?'<span class="meta tl"></span><span class="meta tr"></span><span class="meta bl"></span><div class="mf">'+FC+'</div>':''}${s.lab?`<span class="lb">${esc(s.lab)}</span>`:''}</div>`).join('');
  const cards={},metas={};
  el.querySelectorAll('.card[data-k]').forEach(c=>{const k=c.dataset.k;cards[k]=Flip(c.querySelector(':scope>.fc'));const mf=c.querySelector('.mf');if(mf){cards[k+'_s']=Flip(mf.querySelector('.fc'));metas[k]={tl:c.querySelector('.tl'),tr:c.querySelector('.tr'),bl:c.querySelector('.bl'),mf}}});
  const o={el,spec,cards,metas,
    set(k,v){cards[k]&&cards[k].set(v)},
    meta(k,pos,txt){const m=metas[k];if(m&&m[pos].textContent!==txt)m[pos].textContent=txt},
    showSec(k,on){const m=metas[k];if(m)m.mf.style.display=on?'':'none'},
    fit(){
      const st=el.parentElement;const W=st.clientWidth*(innerWidth<600?.94:.82),H=st.clientHeight*.84;if(!W||!H)return;
      const cs=spec.filter(s=>s!=='col'),cols=spec.length-cs.length,lab=cs.some(s=>s.lab)?1.28:1,G=.07;
      const tw=cs.reduce((a,s)=>a+s.wf*(s.hf||1),0)+cols*.055+(spec.length-1)*G;
      const hh=Math.min(W/tw,H/(Math.max(...cs.map(s=>s.hf||1))*lab));
      const big=cs.filter(s=>!s.sm);
      const th=cs.reduce((a,s)=>a+(s.hf||1)*lab,0)+(cs.length-1)*(lab>1?.24:G);
      const hv=Math.min(W/Math.max(...cs.map(s=>s.wf*(s.hf||1))),H/th);
      let v=S.layout==='vertical'||(S.layout==='auto'&&big.length>1&&hv>hh*(big.length>2?1.12:1.0));
      if(opt.noVert)v=false;
      let h=(v?hv:hh)*S.size/100;h=Math.max(24,h);
      el.classList.toggle('v',v);el.style.setProperty('--ch',h.toFixed(1)+'px');
    }};
  return o;
}

/* ---------------- sounds ---------------- */
let AC=null;
const unlock=()=>{try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
addEventListener('pointerdown',unlock,true);addEventListener('touchend',unlock,true);addEventListener('keydown',unlock,true);
const SOUNDS=[['bell','Bell Sound (Default)'],['classic','Classic Alarm'],['beacon','Beacon'],['sunrise','Sunrise'],['chime','Gentle Chime'],['digital','Digital Beep'],['melody','Short Melody']];
function tone(f,st,dur,type='sine',g0=.3,glide){
  const o=AC.createOscillator(),g=AC.createGain(),v=g0*(S.vol/100);
  o.type=type;o.frequency.setValueAtTime(f,st);if(glide)o.frequency.linearRampToValueAtTime(glide,st+dur);
  g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime(v,st+.012);g.gain.exponentialRampToValueAtTime(.0001,st+dur);
  o.connect(g).connect(AC.destination);o.start(st);o.stop(st+dur+.05);
}
function play(name){
  if(!AC)return;const n=AC.currentTime+.02;
  ({bell:()=>{[0,.55].forEach(d=>{tone(880,n+d,1.4,'sine',.32);tone(1760,n+d,.9,'sine',.12);tone(2640,n+d,.5,'sine',.06)})},
    classic:()=>{for(let i=0;i<8;i++)tone(1050,n+i*.13,.09,'square',.12)},
    beacon:()=>{[0,.45,.9].forEach(d=>tone(620,n+d,.38,'triangle',.3,1000))},
    sunrise:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,n+i*.16,.9,'sine',.22))},
    chime:()=>{[[1046,0],[1318,.25],[1568,.5]].forEach(([f,d])=>tone(f,n+d,1.6,'sine',.2))},
    digital:()=>{[0,.18,.6,.78].forEach(d=>tone(2000,n+d,.1,'square',.1))},
    melody:()=>{[[784,0],[659,.18],[784,.36],[1047,.54],[988,.8],[784,1]].forEach(([f,d])=>tone(f,n+d,.32,'triangle',.25))},
    tick:()=>tone(1800,n,.025,'square',.04)}[name]||(()=>{}))();
}
/* ---------------- toast, wake lock, notifications, speech, csv ---------------- */
let toastT;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2400)}
let WL=null;
async function applyWake(){try{if(S.wake&&!document.hidden&&navigator.wakeLock){if(!WL){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}}else if(WL){const w=WL;WL=null;await w.release()}}catch(e){WL=null}}
document.addEventListener('visibilitychange',applyWake);
function notify(title,body){
  if(!S.notify||!('Notification' in window)||Notification.permission!=='granted')return;
  const o={body,icon:'icon-192.png',badge:'icon-192.png',tag:'flipclock',renotify:true,requireInteraction:true};
  try{if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(title,o)).catch(()=>{});else{const n=new Notification(title,o);n.onclick=()=>{focus();n.close()}}}catch(e){}
}
async function askNotify(){
  if(!('Notification' in window)){toast('Notifications are not supported here');return false}
  try{const r=Notification.permission==='granted'?'granted':await Notification.requestPermission();if(r==='granted'){toast('Notifications on');return true}}catch(e){}
  toast('Notifications were blocked by the browser');return false;
}
function speakTime(d){
  try{if(!('speechSynthesis' in window))return toast('Speech is not supported here');
    const d2=d||new Date(),h=d2.getHours(),m=d2.getMinutes();
    let txt;if(S.h24)txt=`It's ${h} ${m?String(m).padStart(2,'0'):'hundred'}`;else txt=`It's ${h%12||12}${m===0?" o'clock":(m<10?' oh '+m:' '+m)} ${h<12?'A M':'P M'}`;
    const u=new SpeechSynthesisUtterance(txt);u.lang='en-US';u.volume=S.vol/100;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
}
async function copyText(txt,msg){
  try{await navigator.clipboard.writeText(txt);toast(msg||'Copied');return true}catch(e){}
  openSheet(`<div class="shd"><h3>Copy</h3><button data-close>${I('x')}</button></div><p class="empty" style="text-align:left;padding:0 0 10px">Your browser blocked automatic copying. Select the text below and copy it.</p><textarea class="inp" id="cpt" style="min-height:140px;padding:12px;font:13px/1.5 ui-monospace,Menlo,monospace" readonly></textarea>`);
  const t=$('#cpt');t.value=txt;t.focus();t.select();return false;
}
function csvDownload(name,rows){
  const csv=rows.map(r=>r.map(c=>{c=String(c);return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')).join('\n');
  if(window.claude&&window.claude.use){window.claude.use('downloads').then(dl=>{if(!dl)return copyText(csv,'CSV copied');return dl.save({filename:name,data:csv}).then(()=>toast('Saved '+name),()=>{})}).catch(()=>copyText(csv,'CSV copied'));return csv}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Downloaded '+name)}catch(e){copyText(csv,'CSV copied')}
  return csv;
}
/* focus sounds: generated noise, looped */
const AMB=[['off','Off','off'],['white','White noise','noise'],['pink','Pink noise','noise'],['brown','Brown noise','noise'],['rain','Rain','rain'],['waves','Ocean waves','waves']];
let amb=null;
function ambBuffer(kind){
  const sr=AC.sampleRate,len=sr*6,buf=AC.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,last=0;
    for(let i=0;i<len;i++){const w=Math.random()*2-1;
      if(kind==='white')d[i]=w*.35;
      else if(kind==='pink'||kind==='rain'){b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.09;b6=w*.115926}
      else{last=(last+.02*w)/1.02;d[i]=last*3.2}}
    if(kind==='rain')for(let k=0;k<len/sr*28;k++){const at=Math.floor(Math.random()*len),a=Math.random()*.35+.1,dec=sr*(.004+Math.random()*.01);for(let n=0;n<dec*5&&at+n<len;n++)d[at+n]+=(Math.random()*2-1)*a*Math.exp(-n/dec)}
    const f=Math.floor(sr*.05);for(let i=0;i<f;i++){const g=i/f;d[i]=d[i]*g+d[len-f+i]*(1-g)}}
  return buf;
}
function ambStart(kind){
  ambStop(true);if(!AC||kind==='off')return;
  const src=AC.createBufferSource();src.buffer=ambBuffer(kind);src.loop=true;
  const g=AC.createGain();g.gain.value=0;let node=src;
  if(kind==='rain'){const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=500;node.connect(hp);node=hp}
  if(kind==='waves'){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;node.connect(lp);node=lp;
    const sw=AC.createGain();sw.gain.value=.55;const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.09;lg.gain.value=.45;lfo.connect(lg).connect(sw.gain);lfo.start();node.connect(sw);node=sw;src._lfo=lfo}
  node.connect(g).connect(AC.destination);src.start();
  g.gain.linearRampToValueAtTime(S.ambVol/100*.6,AC.currentTime+1.5);
  amb={kind,src,g};
}
function ambStop(now){if(!amb)return;const a=amb;amb=null;try{a.g.gain.cancelScheduledValues(AC.currentTime);a.g.gain.setValueAtTime(a.g.gain.value,AC.currentTime);a.g.gain.linearRampToValueAtTime(0,AC.currentTime+(now?.05:.6));setTimeout(()=>{try{a.src.stop();a.src._lfo&&a.src._lfo.stop()}catch(e){}},now?80:700)}catch(e){}}
function ambSync(){
  const want=S.amb!=='off'&&(!S.ambAuto||(ST.run&&ST.mode==='work'));
  if(want&&AC&&(!amb||amb.kind!==S.amb))ambStart(S.amb);else if(!want&&amb)ambStop();
  if(amb&&amb.g)try{amb.g.gain.setTargetAtTime(S.ambVol/100*.6,AC.currentTime,.2)}catch(e){}
  const b=document.getElementById('ambBtn');if(b){const n=AMB.find(a=>a[0]===S.amb);b.innerHTML=I(S.amb==='off'?'headphones':n[2])+'Focus sound: '+n[1];b.classList.toggle('on',S.amb!=='off')}
}
function openAmb(){
  unlock();
  openSheet(`<div class="shd"><h3>Focus sound</h3><button data-close>${I('x')}</button></div>
  <div class="sec">Sound</div><div class="ambg">${AMB.map(a=>`<button data-amb="${a[0]}" class="${S.amb===a[0]?'on':''}" aria-pressed="${S.amb===a[0]}">${I(a[2])}<span>${a[1]}</span></button>`).join('')}</div>
  <div class="sec">Options</div><div class="grp"><div class="it"><span>Volume</span><input type="range" id="ambv" min="5" max="100" step="5" value="${S.ambVol}" style="max-width:55%" aria-label="Focus sound volume"><output id="ambvo">${S.ambVol}%</output></div>
  <label class="it"><span>Only play while focusing</span><input type="checkbox" class="sw" id="amba" ${S.ambAuto?'checked':''}></label></div>
  <p class="empty" style="text-align:left;padding:12px 2px 0;font-size:13px">With "Only play while focusing" on, the sound starts with a Work session and stops on breaks and pauses.</p>`);
  const B=$('#sheetBody');
  B.onclick=e=>{const b=e.target.closest('[data-amb]');if(!b)return;S.amb=b.dataset.amb;save();$$('.ambg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
    if(S.amb!=='off'&&S.ambAuto&&!(ST.run&&ST.mode==='work')){ambStart(S.amb);clearTimeout(openAmb.t);openAmb.t=setTimeout(ambSync,2500)}else ambSync()};
  B.oninput=e=>{if(e.target.id==='ambv'){S.ambVol=+e.target.value;$('#ambvo').value=S.ambVol+'%';save();if(amb)amb.g.gain.setTargetAtTime(S.ambVol/100*.6,AC.currentTime,.1)}};
  B.onchange=e=>{if(e.target.id==='amba'){S.ambAuto=e.target.checked;save();ambSync()}};
}
/* first-run tips */
function openTips(){
  const tips=[['clock','Pick a tool','Use the bar at the bottom: clock, study timer, timer, stopwatch, countdown and alarm.'],
    ['timer','Tap the numbers','On Timer, Study, Countdown and Alarm, tap the big numbers to set a time.'],
    ['fs','Go fullscreen','Double-tap the clock, or press F. Double-tap again (or Esc) to leave.'],
    ['gear','Make it yours','Settings has themes, colors, flip styles and sounds.']];
  openSheet(`<div class="shd"><h3>Welcome to Flip Clock</h3><button data-close>${I('x')}</button></div>
   <ul class="tips">${tips.map(([i,h,t])=>`<li><span class="ti">${I(i)}</span><div><b>${h}</b><p>${t}</p></div></li>`).join('')}</ul>
   <p class="empty" style="text-align:left;padding:4px 2px 0;font-size:13px">On a computer, press <kbd>?</kbd> for keyboard shortcuts.</p>
   <button class="btn p" data-close style="width:100%;margin-top:16px">Got it</button>`);
  S.tipsSeen=true;save();
}
/* keyboard shortcuts help */
const KEYS=[['Space','Start / pause (Study, Timer, Stopwatch)'],['R','Reset (Study, Timer, Stopwatch)'],['L','Lap (Stopwatch)'],['1 – 6','Go to Clock, Study, Timer, Stopwatch, Countdown, Alarm'],['W','World clock'],['F','Fullscreen'],['T','Switch light / dark theme'],['S','Speak the time'],[',','Settings'],['?','Show this list'],['Esc','Close / exit fullscreen / stop alarm']];
function openKeys(){openSheet(`<div class="shd"><h3>Keyboard shortcuts</h3><button data-close>${I('x')}</button></div><div class="grp" style="margin-top:10px">${KEYS.map(([k,d])=>`<div class="it"><span>${d}</span><kbd>${k}</kbd></div>`).join('')}</div>`)}
/* favicon follows the accent color */
function drawIcon(size,accent){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),r=size*.22;
  x.fillStyle='#000';x.beginPath();x.roundRect(0,0,size,size,r);x.fill();
  const cw=size*.6,ch=size*.72,x0=(size-cw)/2,y0=(size-ch)/2;x.fillStyle=accent;x.beginPath();x.roundRect(x0,y0,cw,ch,cw*.12);x.fill();
  x.fillStyle='#fff';x.font=`700 ${ch*.52}px -apple-system,Segoe UI,Roboto,Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('12',size/2,size/2+ch*.03);
  x.fillStyle='rgba(0,0,0,.45)';x.fillRect(x0,size/2-Math.max(1,size*.008),cw,Math.max(2,size*.016));return c.toDataURL('image/png')}
function applyIcon(){
  try{const a=S.accent,fav=document.querySelector('link[rel=icon]'),ap=document.querySelector('link[rel=apple-touch-icon]');
    if(/^#[0-9a-f]{6}$/i.test(a||'')&&CanvasRenderingContext2D.prototype.roundRect){fav.href=drawIcon(64,a);ap.href=drawIcon(180,a)}else{fav.href='icon-192.png';ap.href='icon-192.png'}
    const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=getComputedStyle(document.body).getPropertyValue('--bg').trim()||'#000000'}catch(e){}
}
let installEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
let ringIv=null,ringKind='';
function ring(title,sub,kind){
  ringKind=kind;$('#ringIcon').innerHTML=I(kind==='alarm'?'alarm':kind==='study'?'study':'timer');
  $('#ringT').textContent=title;$('#ringP').textContent=sub||'';
  $('#ringSnz').style.display=kind==='alarm'?'':'none';$('#ringSnz').textContent='Snooze 5 min';$('#ringStop').textContent='Stop';
  $('#ring').classList.add('on');clearInterval(ringIv);play(S.sound);let k=0;ringIv=setInterval(()=>{play(S.sound);if(++k>50)stopRing()},2400);
  try{document.title='⏰ '+title}catch(e){}
  notify(title,sub||'');
}
function stopRing(){clearInterval(ringIv);ringIv=null;$('#ring').classList.remove('on');tick()}
$('#ringStop').onclick=stopRing;
$('#ringSnz').onclick=()=>{D.snz=Date.now()+300000;save();stopRing();if(D.page==='alarm')renderAlarms()};

/* ---------------- shell ---------------- */
const PAGES=[['clock','clock','Clock','Flip Clock'],['study','study','Study','Study Timer'],['timer','timer','Timer','Timer'],['stopwatch','stopwatch','Stopwatch','Stopwatch'],['countdown','countdown','Countdown','Countdown'],['alarm','alarm','Alarm','Alarm Clock']];
const PT={...Object.fromEntries(PAGES.map(p=>[p[0],p])),time:['time','clock','','World Clock']};
function renderShell(){
  $('#tabbar').innerHTML=PAGES.map(p=>`<button data-p="${p[0]}" aria-label="${p[2]}">${I(p[1])}<span>${p[2]}</span></button>`).join('');
  $('#setBtn').innerHTML=I('gear');$('#setBtn').setAttribute('aria-label','Open Settings');
  $('#fsBtn').innerHTML=I('fs');$('#fsBtn').setAttribute('aria-label','Enter Fullscreen');
  $('#hint').textContent='Double-tap or press Esc to exit fullscreen';
}
const rgbOf=h=>{const n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255]};
const hexOf=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const relL=h=>{const [r,g,b]=rgbOf(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const x=relL(a),y=relL(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* Shift a colour toward black (or white) until it reaches the target contrast against another colour. */
function ensure(c,against,target,dir){let t=0,x=c;const end=dir==='dark'?[0,0,0]:[255,255,255],o=rgbOf(c);while(ratio(x,against)<target&&t<1){t+=.04;x=hexOf(o.map((v,i)=>v+(end[i]-v)*t))}return x}
function onColor(bg){return ratio(bg,'#ffffff')>=4.5?['#ffffff',bg]:ratio(bg,'#000000')>=7?['#000000',bg]:['#ffffff',ensure(bg,'#ffffff',4.5,'dark')]}
function toHex(c){c=c.trim();if(/^#[0-9a-f]{6}$/i.test(c))return c;const m=c.match(/\d+/g);return m?hexOf(m.slice(0,3).map(Number)):'#2f7cf6'}
function applyContrast(){
  const cs=getComputedStyle(document.body),acc=toHex(cs.getPropertyValue('--accent')),bg=toHex(cs.getPropertyValue('--bg')),light=relL(bg)>.5;
  const [on,abg]=onColor(acc);document.body.style.setProperty('--acc-bg',abg);document.body.style.setProperty('--on-acc',on);
  document.body.style.setProperty('--acc-text',ratio(acc,bg)>=4.5?acc:ensure(acc,bg,4.5,light?'dark':'light'));
}
function applyTheme(){
  setTimeout(applyContrast,0);
  setTimeout(applyIcon,0);
  if(D.page==='study'&&R._study)setTimeout(()=>R._study&&D.page==='study'&&R._study());
  document.body.dataset.theme=S.theme;document.body.dataset.flip=S.flip;
  if(/^#[0-9a-f]{6}$/i.test(S.accent||''))document.body.style.setProperty('--accent',S.accent);else document.body.style.removeProperty('--accent');
  document.body.style.setProperty('--rr',(S.radius/280).toFixed(4));
  document.body.style.setProperty('--fd',{simple:'240ms',standard:'280ms',pro:'260ms'}[S.flip]||'280ms');
  const light=S.theme==='light'||S.theme==='sand';
  $('#themeBtn').innerHTML=I(light?'moon':'sun');$('#themeBtn').setAttribute('aria-label',light?'Switch to Dark Theme':'Switch to Light Theme');
  const m=document.querySelector('meta[name=theme-color]');
}
$('#themeBtn').onclick=()=>{S.theme=(S.theme==='light'||S.theme==='sand')?'dark':'light';applyTheme();save();if($('#sheet').classList.contains('on'))openSettings()};
$('#tabbar').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.p)};
addEventListener('scroll',()=>$('#hdr').classList.toggle('scrolled',scrollY>4),{passive:true});
function go(p){show(p);try{if(location.hash!=='#'+p)location.hash=p}catch(e){}}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(PT[h]&&h!==D.page)show(h)});

/* fullscreen */
let hintT;
function setFs(on){document.body.classList.toggle('fs',on);if(on){scrollTo(0,0);$('#hint').classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>$('#hint').classList.remove('on'),2600)}setTimeout(fitAll,80)}
$('#fsBtn').onclick=()=>{setFs(true);try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();r&&r.catch&&r.catch(()=>{})}catch(e){}};
function exitFs(){setFs(false);try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('fs'))setFs(false)});
let lastTap=0;
document.addEventListener('dblclick',e=>{if(document.body.classList.contains('fs'))exitFs();else if(e.target.closest('.stage'))$('#fsBtn').click()});
document.addEventListener('touchend',()=>{const n=Date.now();if(n-lastTap<320&&document.body.classList.contains('fs'))exitFs();lastTap=n});

/* ---------------- pages ---------------- */
function tapEdit(stage,label,fn){
  stage.classList.add('tap');
  const b=document.createElement('button');b.className='sr edit-btn';b.textContent=label;b.addEventListener('click',e=>{e.stopPropagation();fn()});stage.append(b);
  let t=0;stage.addEventListener('click',e=>{if(e.target===b)return;clearTimeout(t);t=setTimeout(fn,260)});
  stage.addEventListener('dblclick',()=>clearTimeout(t));
}
function timeInputs(h,m,sx){const f=(u,v,mx,l)=>`<label class="tbox"><input type="number" inputmode="numeric" data-u="${u}" min="0" max="${mx}" value="${pad(v)}" aria-label="${l}"><small>${l}</small></label>`;return f('h',h,99,'Hours')+'<span>:</span>'+f('m',m,59,'Minutes')+'<span>:</span>'+f('s',sx,59,'Seconds')}
function readTime(root){const g=u=>{const i=root.querySelector(`input[data-u=${u}]`),mx=+i.max;return Math.min(mx,Math.max(0,Math.floor(+i.value||0)))};return g('h')*3600+g('m')*60+g('s')}
const hint=t=>`<p class="taphint">${t}</p>`;
let DISP=[],main=$('#main');
function fitAll(){DISP.forEach(d=>d.fit())}
const ro=new ResizeObserver(()=>fitAll());ro.observe(main);
addEventListener('resize',fitAll);

function clockSpec(){return [{k:'h',wf:.83,meta:1},{k:'m',wf:.83,meta:1}]}
function updClock(d,dt,z){
  let h=dt.getHours(),ap='';
  if(!S.h24){ap=h<12?'AM':'PM';h=h%12||12}
  d.set('h',pad(h));d.set('m',pad(dt.getMinutes()));
  const showD=S.date;
  d.meta('h','tl',showD?dt.toLocaleDateString(LOC(),{month:'short',day:'numeric'}):'');
  d.meta('m','tr',showD?dt.toLocaleDateString(LOC(),{weekday:'long'}):'');
  d.meta('h','bl',ap);
  d.showSec('h',false);d.showSec('m',S.sec);if(S.sec)d.set('m_s',pad(dt.getSeconds()));
}
const fmtT=(dt,sec)=>{let h=dt.getHours(),m=pad(dt.getMinutes());if(S.h24)return pad(h)+':'+m+(sec?':'+pad(dt.getSeconds()):'');return (h%12||12)+':'+m+(sec?':'+pad(dt.getSeconds()):'')+' '+(h<12?'AM':'PM')};

const R={};
/* ---- clock ---- */
R.clock=()=>{
  main.innerHTML=`<section class="screen"><div class="stage"><div class="disp" id="dc"></div></div></section>
  <div class="below"><div class="panel"><h2>${'World Clock'}</h2><div class="cg" id="hcg">${HOME12.map(z=>`<a href="#time" data-z="${z}">${esc(cname(z))}<span></span></a>`).join('')}</div><a class="more" href="#time" id="allc">${'All cities and time zones'} →</a></div></div>`;
  const d=Display($('#dc'),clockSpec());DISP=[d];
  $('#hcg').onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const z=a.dataset.z;if(!D.cities.includes(z))D.cities.push(z);D.wsel=z;save();go('time')};
  $('#allc').onclick=e=>{e.preventDefault();D.wsel='';go('time')};
  let ls=-1;return now=>{updClock(d,now);if(now.getSeconds()===ls)return;ls=now.getSeconds();$$('#hcg a').forEach(a=>{const s=a.lastChild,x=fmtT(tzDate(a.dataset.z,now));if(s.textContent!==x)s.textContent=x})};
};
/* ---- world ---- */
R.time=()=>{
  main.innerHTML=`<section class="screen"><div class="wh"><h2 id="wt"></h2><p id="ws"></p><p id="wsun"></p></div><div class="stage"><div class="disp" id="dw"></div></div>
  <div class="wrow"><button class="tb" id="wadd" aria-label="${'Add city'}">${I('plus')}</button><button class="tb${D.wedit?' on':''}" id="wed" aria-label="${'Edit'}">${I('pencil')}</button><button class="tb" id="wloc" aria-label="${'Your time'}">${I('clock')}</button><span class="vl"></span><div class="wchips" id="wch"></div></div></section>`;
  const d=Display($('#dw'),clockSpec());DISP=[d];
  let lastS=-1;
  const chips=()=>{lastS=-1;
    const list=['',...D.cities];
    $('#wch').innerHTML=list.map(z=>`<button class="wc${(D.wsel||'')===z?' on':''}" data-z="${z}"><b>${z?esc(cname(z)):'Your Time'}</b><small></small>${D.wedit&&z?'<span class="rm">×</span>':''}</button>`).join('');
  };
  chips();
  $('#wch').onclick=e=>{const b=e.target.closest('.wc');if(!b)return;const z=b.dataset.z;
    if(e.target.closest('.rm')){D.cities=D.cities.filter(x=>x!==z);if(D.wsel===z)D.wsel='';save();chips();return}
    D.wsel=z;save();chips();tick()};
  $('#wed').onclick=()=>{D.wedit=!D.wedit;$('#wed').classList.toggle('on',D.wedit);save();chips()};
  $('#wloc').onclick=()=>{D.wsel='';save();chips();tick()};
  $('#wadd').onclick=()=>openCityPicker(z=>{if(!D.cities.includes(z))D.cities.push(z);D.wsel=z;save();chips();tick()});
  let lastSel=null;
  return now=>{
    const z=D.wsel||HERE,dt=D.wsel?tzDate(z,now):now;updClock(d,dt);
    if(lastSel!==D.wsel+now.getMinutes()){lastSel=D.wsel+now.getMinutes();
      const om=offMin(z,now),lm=-now.getTimezoneOffset(),df=(om-lm)/60;
      $('#wt').innerHTML=D.wsel?`${esc(cname(z))}${ccountry(z)?', '+esc(ccountry(z)):''}`:'Your Local Time';
      const rel=df===0?'same time as you':df>0?`${df} hours ahead of you`:`${-df} hours behind you`;
      $('#ws').innerHTML=`${esc(cname(z))} · ${utcLbl(om)}${D.wsel?` · <em>${rel}</em>`:''}`;
      const c=CM[z];let sun='';
      if(c){const tz=tzDate(z,now),st=sunTimes(c[3],c[4],tz);if(st){const f=ms=>fmtT(tzDate(z,new Date(ms)));sun=`↑ ${f(st[0])}  ↓ ${f(st[1])}`}}
      $('#wsun').textContent=sun;
    }
    if(now.getSeconds()===lastS)return;lastS=now.getSeconds();
    $$('#wch .wc').forEach(b=>{const zz=b.dataset.z,s=b.querySelector('small');let x;
      if(!zz)x=fmtT(now);else{const df=(offMin(zz,now)+now.getTimezoneOffset())/60;x=fmtT(tzDate(zz,now))+'  '+(df===0?'±0':(df>0?'+':'−')+Math.abs(df))+' '+'hr'}
      if(s.textContent!==x)s.textContent=x});
  };
};
function openCityPicker(cb){
  const avail=CITIES.filter(c=>!D.cities.includes(c[0]));
  openSheet(`<div class="shd"><h3>${'Add City'}</h3><button data-close>${I('x')}</button></div>
  <input class="inp" id="csrch" placeholder="${'Search city'}" autocomplete="off"><ul class="clist" id="cl"></ul>`);
  const draw=q=>{q=(q||'').toLowerCase();$('#cl').innerHTML=avail.filter(c=>!q||(c[1]+c[2]).toLowerCase().includes(q)).map(c=>`<li><button data-z="${c[0]}">${esc(c[1])}<span>${esc(c[2])} · ${fmtT(tzDate(c[0],new Date()))}</span></button></li>`).join('')||`<p class="empty">${'No cities found'}</p>`};
  draw();$('#csrch').oninput=e=>draw(e.target.value);
  $('#cl').onclick=e=>{const b=e.target.closest('button');if(b){closeSheet();cb(b.dataset.z)}};
}

/* ---- study ---- */
const MODES={work:['work','Work','#d14b3b','rgba(209,75,59,.22)'],short:['cup','Short Break','#2f9e6b','rgba(47,158,107,.2)'],long:['lounge','Long Break','#3b7bd9','rgba(59,123,217,.2)']};
const ST=D.st,SS=S.study;
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
const lum=h=>{const n=parseInt(h.slice(1),16);return ((n>>16&255)*.299+(n>>8&255)*.587+(n&255)*.114)/255};
/* With an accent color chosen, Work uses it and the breaks use softer mixes of it; otherwise the classic red/green/blue. */
function mix(h,w,t){const a=parseInt(h.slice(1),16),b=parseInt(w.slice(1),16),c=k=>Math.round((a>>k&255)*(1-t)+(b>>k&255)*t);return '#'+[16,8,0].map(k=>c(k).toString(16).padStart(2,'0')).join('')}
function modeColor(m){const a=S.accent;if(!/^#[0-9a-f]{6}$/i.test(a||''))return MODES[m][2];return m==='work'?a:m==='short'?mix(a,'#ffffff',.25):mix(a,'#000000',.25)}
const stLen=m=>SS[m]*60000;
if(ST.rem==null)ST.rem=stLen(ST.mode);
const todayH=()=>{const k=dkey(new Date());return D.hist[k]||(D.hist[k]={n:0,m:0})};
function stSet(mode,auto){ST.mode=mode;ST.run=false;ST.rem=stLen(mode);if(auto){ST.end=Date.now()+ST.rem;ST.run=true}save();setTimeout(ambSync)}
function stDone(){
  if(ST.mode==='work'){const h=todayH();h.n++;h.m+=SS.work;ST.cycle++;
    const tk=D.tasks.find(x=>x.id===ST.task);if(tk){tk.doneN=(tk.doneN||0)+1;if(SS.autoCheck&&tk.doneN>=tk.est)tk.done=true}
    const nx=ST.cycle%SS.every===0?'long':'short';stSet(nx,SS.autoBreak);
    if(SS.beep)ring('Time for a break!',`Session complete · ${h.n} today`,'study');
  }else{stSet('work',SS.autoWork);if(SS.beep)ring('Back to focus!','Break is over','study')}
  if(D.page==='study')R._study&&R._study();
}
R.study=()=>{
  main.innerHTML=`<section class="screen"><div class="glow" id="glow"></div>
  <div class="seg" id="smode" style="position:relative;margin-top:clamp(4px,3vh,30px)">${Object.entries(MODES).map(([k,m])=>`<button data-m="${k}">${I(m[0])}${m[1]}</button>`).join('')}</div>
  <div class="stage"><div class="disp" id="ds"></div></div>
  <div class="ctl" style="position:relative;padding-top:4px"><div class="pbar" id="pbar"><i></i></div><div class="dots" id="sdots"></div>
  <div class="row" style="gap:14px"><button class="btn round" id="sreset" aria-label="${'Reset'}">${I('reset')}</button><button class="btn red" id="sgo" style="min-width:122px"></button><button class="btn round" id="sskip" aria-label="${'Skip'}">${I('skip')}</button></div>
  ${hint("Tap the time to change session lengths")}<div class="today" id="stoday"></div><button class="mini-btn amb-btn" id="ambBtn"></button></div></section>
  <div class="below">
   <div class="panel"><h2>${'Tasks'}</h2>
    <form class="tadd" id="tform"><input class="inp" id="tin" maxlength="80" placeholder="${'Add a task...'}"><button type="button" class="est" id="test">${I('timer')}<span>1</span></button><button class="add" aria-label="${'Add'}">${I('plus')}</button></form>
    <ul class="tl" id="tlist"></ul></div>
   <div class="panel"><h2>${'Progress'}<span class="hact"><button class="mini-btn" id="stcsv">${I('chart')}Export CSV</button></span></h2><div class="stats" id="stats"></div><div class="wk"><h3>${'Last 7 days'}</h3><div class="bars" id="bars"></div></div></div>
  </div>`;
  const d=Display($('#ds'),[{k:'m',wf:.82},'col',{k:'s',wf:.82}]);DISP=[d];
  let est=1;
  const ui=()=>{
    const m=MODES[ST.mode];
    $$('#smode button').forEach(b=>b.classList.toggle('on',b.dataset.m===ST.mode));
    const mc=modeColor(ST.mode),[on,bgc]=onColor(mc);document.body.style.setProperty('--mc',mc);$('#glow').style.setProperty('--gc',hexA(mc,.22));$('#sgo').style.background=bgc;$('#sgo').style.color=on;
    $('#sgo').innerHTML=ST.run?I('pause')+'Pause':I('play')+(ST.rem<stLen(ST.mode)?'Resume':'Start');
    $('#sreset').disabled=!ST.run&&ST.rem>=stLen(ST.mode);
    const c=ST.cycle%SS.every;$('#sdots').innerHTML=Array.from({length:SS.every},(_,i)=>`<i class="${i<c?'d':i===c&&ST.mode==='work'?'c':''}"></i>`).join('');
    const h=todayH();$('#stoday').innerHTML=I('chart')+`Today: ${h.n} completed · ${h.m} min focused`;
    tasks();stats();
  };
  const tasks=()=>{
    $('#tlist').innerHTML=D.tasks.length?D.tasks.map(k=>`<li data-id="${k.id}" class="${k.id===ST.task?'act':''}${k.done?' dn':''}"><button class="ck" aria-label="${'Done'}">${k.done?I('check'):''}</button><span class="tt">${esc(k.t)}</span><span class="tc">${k.doneN||0}/${k.est}</span><button class="x" aria-label="${'Delete'}">${I('trash')}</button></li>`).join(''):`<li class="empty">${'No tasks yet. Add a task to track your study sessions.'}</li>`;
  };
  const stats=()=>{
    const h=todayH();let streak=0;const dd=new Date();if(!(D.hist[dkey(dd)]||{}).n)dd.setDate(dd.getDate()-1);
    while((D.hist[dkey(dd)]||{}).n){streak++;dd.setDate(dd.getDate()-1)}
    $('#stats').innerHTML=`<div class="stat"><b>${h.n}/${SS.goal}</b><small>${'Daily goal'}</small><div class="bar"><i style="width:${Math.min(100,h.n/SS.goal*100)}%"></i></div></div><div class="stat"><b>${h.m} ${'min'}</b><small>${'Focus time'}</small></div><div class="stat"><b>${streak}</b><small>${'Day streak'}</small></div>`;
    const days=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);days.push(x)}
    const mx=Math.max(SS.goal,...days.map(x=>(D.hist[dkey(x)]||{}).n||0));
    const dn=['S','M','T','W','T','F','S'];
    $('#bars').innerHTML=`<i class="gl" style="bottom:calc(${SS.goal/mx} * (100% - 28px) + 28px)"></i>`+days.map((x,i)=>{const n=(D.hist[dkey(x)]||{}).n||0;return `<div class="${i===6?'now':''}" title="${n}"><span style="height:calc(100% - 28px)"><i style="height:${n/mx*100}%"></i></span><small>${dn[x.getDay()]}</small></div>`}).join('');
  };
  R._study=ui;ui();ambSync();
  tapEdit($('#ds').parentElement,'Change session lengths',()=>{
    if(ST.run){toast('Pause the session to change it');return}
    const row=(k,l,mx)=>`<div class="it"><span>${l}</span><div class="stp"><button type="button" data-k="${k}" data-d="-1" aria-label="Less ${l}">−</button><b id="sq_${k}">${SS[k]}</b><button type="button" data-k="${k}" data-d="1" aria-label="More ${l}">+</button></div></div>`;
    openSheet(`<div class="shd"><h3>Session lengths</h3><button data-close>${I('x')}</button></div>
     <div class="pre3" style="margin-top:8px">${[[25,5,15,'Classic'],[15,3,9,'Short'],[50,10,30,'Long']].map(a=>`<button data-p="${a.slice(0,3)}" class="${SS.work===a[0]&&SS.short===a[1]&&SS.long===a[2]?'on':''}">${a[3]}<br><small>${a.slice(0,3).join(' · ')}</small></button>`).join('')}</div>
     <div class="sec">Minutes</div><div class="grp">${row('work','Work',180)}${row('short','Short break',60)}${row('long','Long break',90)}</div>
     <button class="btn p" data-close style="width:100%;margin-top:18px">Done</button>`);
    const B=$('#sheetBody');const lim={work:180,short:60,long:90};
    B.onclick=e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.k){const k=b.dataset.k;SS[k]=Math.min(lim[k],Math.max(1,SS[k]+ +b.dataset.d));$('#sq_'+k).textContent=SS[k];studyChanged(k);$$('#sheetBody .pre3 button').forEach(x=>x.classList.remove('on'))}
      else if(b.dataset.p){const [w,sh,l]=b.dataset.p.split(',').map(Number);Object.assign(SS,{work:w,short:sh,long:l});studyChanged('work');['work','short','long'].forEach(k=>$('#sq_'+k).textContent=SS[k]);$$('#sheetBody .pre3 button').forEach(x=>x.classList.toggle('on',x===b))}};
  });
  $('#ambBtn').onclick=openAmb;
  $('#smode').onclick=e=>{const b=e.target.closest('button');if(b){stSet(b.dataset.m);ui();tick()}};
  $('#sgo').onclick=()=>{unlock();if(ST.run){ST.rem=ST.end-Date.now();ST.run=false}else{ST.end=Date.now()+ST.rem;ST.run=true}save();ui();ambSync()};
  $('#sreset').onclick=()=>{stSet(ST.mode);ui();tick()};
  $('#sskip').onclick=()=>{if(ST.mode==='work')stSet(ST.cycle%SS.every===SS.every-1?'long':'short');else stSet('work');if(ST.mode!=='work'&&false);ui();tick()};
  $('#stcsv').onclick=()=>{const ks=Object.keys(D.hist).sort();csvDownload('study-stats.csv',[['Date','Sessions','Focus minutes'],...ks.map(k=>[k,D.hist[k].n,D.hist[k].m]),[],['Task','Sessions done','Sessions planned','Done'],...D.tasks.map(t=>[t.t,t.doneN||0,t.est,t.done?'yes':'no'])])};
  $('#test').onclick=()=>{est=est%10+1;$('#test span').textContent=est};
  $('#tform').onsubmit=e=>{e.preventDefault();const v=$('#tin').value.trim();if(!v)return;const id=Date.now();D.tasks.push({id,t:v,est,doneN:0,done:false});if(!ST.task)ST.task=id;$('#tin').value='';est=1;$('#test span').textContent=1;save();ui()};
  $('#tlist').onclick=e=>{const li=e.target.closest('li[data-id]');if(!li)return;const id=+li.dataset.id,k=D.tasks.find(x=>x.id===id);
    if(e.target.closest('.x')){D.tasks=D.tasks.filter(x=>x.id!==id);if(ST.task===id)ST.task=null}
    else if(e.target.closest('.ck'))k.done=!k.done;else ST.task=id;save();ui()};
  return now=>{
    const rem=ST.run?ST.end-now.getTime():ST.rem,s=Math.max(0,Math.ceil(rem/1000));
    d.set('m',pad(Math.floor(s/60)));d.set('s',pad(s%60));
    $('#pbar i').style.width=(100-rem/stLen(ST.mode)*100).toFixed(2)+'%';
  };
};

/* ---- timer ---- */
const TM=D.tm;
const TPRE=[15,20,30,45,60,120,180,240,300,600,900,1200,1500,1800,2700,3600];
const TQUICK=[60,180,300,600,900,1500,1800,3600];
const tpl=s=>s<60?`${s} sec`:`${s/60} min`;
R.timer=()=>{
  main.innerHTML=`<section class="screen"><div class="stage"><div class="disp" id="dt"></div></div>
  <div class="ctl"><div class="row" style="gap:14px"><button class="btn" id="treset" style="min-width:122px">${I('reset')}${'Reset'}</button><button class="btn p" id="tgo"></button></div>
  <div class="chips" id="tpre">${TQUICK.map(s=>`<button class="chip" data-s="${s}">${tpl(s)}</button>`).join('')}</div>
  ${hint('Tap the time to set your own')}</div></section>
  <div class="below"><div class="panel"><h2>More timers<small>Run several at once</small></h2>
   <form class="mtf" id="mtf"><input class="inp" id="mtl" maxlength="30" placeholder="Label, e.g. Eggs"><div class="boxes"><label class="box"><input type="number" id="mth" min="0" max="99" value="0" inputmode="numeric" aria-label="Hours"></label><span>:</span><label class="box"><input type="number" id="mtm" min="0" max="59" value="10" inputmode="numeric" aria-label="Minutes"></label><span>:</span><label class="box"><input type="number" id="mts" min="0" max="59" value="0" inputmode="numeric" aria-label="Seconds"></label></div><button class="add" aria-label="Add timer">${I('plus')}</button></form>
   <ul class="mtl" id="mtlist"></ul></div></div>`;
  const d=Display($('#dt'),[{k:'h',wf:.82},'col',{k:'m',wf:.82},'col',{k:'s',wf:.82}]);DISP=[d];
  const ui=()=>{
    $$('#tpre .chip').forEach(c=>c.classList.toggle('on',+c.dataset.s===TM.sel));
    $('#tgo').innerHTML=TM.run?I('pause')+'Pause':I('play')+(TM.rem<TM.total&&TM.rem>0?'Resume':'Start');
    $('#treset').disabled=!TM.run&&TM.rem===TM.total;
  };
  R._timer=ui;ui();
  $('#tpre').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;TM.sel=+b.dataset.s;TM.total=TM.rem=TM.sel*1000;TM.run=false;save();ui();tick()};
  const setTimer=(sec,start)=>{TM.total=TM.rem=sec*1000;TM.sel=TPRE.includes(sec)?sec:0;TM.run=false;if(start&&sec>0){unlock();TM.end=Date.now()+TM.rem;TM.run=true}save();ui();tick()};
  const editTimer=()=>{
    if(TM.run){toast('Pause the timer to change it');return}
    const tt=Math.round(TM.total/1000);
    openSheet(`<div class="shd"><h3>Set timer</h3><button data-close>${I('x')}</button></div>
     <form id="tsf"><div class="bigin">${timeInputs(Math.floor(tt/3600),Math.floor(tt%3600/60),tt%60)}</div>
     <div class="sec">Presets</div><div class="chips sheetchips">${TPRE.map(x=>`<button type="button" class="chip${x===TM.sel?' on':''}" data-s="${x}">${tpl(x)}</button>`).join('')}</div>
     <div class="row" style="margin-top:18px"><button type="button" class="btn" id="tsset" style="flex:1">Set</button><button class="btn p" style="flex:1">${I('play')}Start</button></div></form>`);
    const B=$('#sheetBody'),val=()=>readTime(B);
    B.querySelector('.sheetchips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;setTimer(+c.dataset.s,true);closeSheet()};
    $('#tsset').onclick=()=>{const v=val();if(!v){toast('Set a time first');return}setTimer(v,false);closeSheet()};
    $('#tsf').onsubmit=e=>{e.preventDefault();const v=val();if(!v){toast('Set a time first');return}setTimer(v,true);closeSheet()};
    setTimeout(()=>{const f=B.querySelector('input[data-u=m]');f&&f.focus();f&&f.select()},250);
  };
  tapEdit($('#dt').parentElement,'Set the timer',editTimer);R._editTimer=editTimer;
  $('#tgo').onclick=()=>{if(TM.run){TM.rem=TM.end-Date.now();TM.run=false}else{if(TM.rem<=0)TM.rem=TM.total;if(TM.rem<=0)return;TM.end=Date.now()+TM.rem;TM.run=true}save();ui()};
  $('#treset').onclick=()=>{TM.run=false;TM.rem=TM.total;save();ui();tick()};
  const mtRow=x=>`<li data-id="${x.id}"><span class="ml">${esc(x.l)}</span><span class="mt"></span><div class="ma"><button class="go" data-a="go" aria-label="${x.run?'Pause':'Start'}">${I(x.run?'pause':'play')}</button><button data-a="reset" aria-label="Reset">${I('reset')}</button><button data-a="del" aria-label="Delete">${I('trash')}</button></div><div class="mb"><i></i></div></li>`;
  const mtDraw=()=>{$('#mtlist').innerHTML=D.timers.length?D.timers.map(mtRow).join(''):'<li class="empty">No extra timers yet. Add one above.</li>';mtTick(new Date())};
  const mtTick=now=>{$$('#mtlist li[data-id]').forEach(li=>{const x=D.timers.find(t=>t.id==li.dataset.id);if(!x)return;const rem=Math.max(0,x.run?x.end-now.getTime():x.rem),s=Math.ceil(rem/1000);
    const txt=(s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60),mt=li.querySelector('.mt');if(mt.textContent!==txt)mt.textContent=txt;
    li.classList.toggle('done',rem<=0);li.querySelector('.mb i').style.width=(100-rem/x.total*100).toFixed(1)+'%'})};
  R._mt=mtDraw;mtDraw();
  $('#mtf').onsubmit=e=>{e.preventDefault();const h=Math.min(99,Math.max(0,+$('#mth').value||0)),m=Math.min(59,Math.max(0,+$('#mtm').value||0)),sx=Math.min(59,Math.max(0,+$('#mts').value||0)),tot=(h*3600+m*60+sx)*1000;
    if(!tot){toast('Set a time first');return}const l=$('#mtl').value.trim()||('Timer '+(D.timers.length+1));D.timers.push({id:Date.now(),l,total:tot,rem:tot,run:true,end:Date.now()+tot});$('#mtl').value='';unlock();save();mtDraw()};
  $('#mtlist').onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=+b.closest('li').dataset.id,x=D.timers.find(t=>t.id===id);if(!x)return;
    if(b.dataset.a==='del')D.timers=D.timers.filter(t=>t!==x);
    else if(b.dataset.a==='reset'){x.run=false;x.rem=x.total}
    else if(x.run){x.rem=x.end-Date.now();x.run=false}else{if(x.rem<=0)x.rem=x.total;x.end=Date.now()+x.rem;x.run=true}
    save();mtDraw()};
  return now=>{const rem=TM.run?TM.end-now.getTime():TM.rem,s=Math.max(0,Math.ceil(rem/1000));d.set('h',pad(Math.floor(s/3600)));d.set('m',pad(Math.floor(s%3600/60)));d.set('s',pad(s%60));mtTick(now)};
};

/* ---- stopwatch ---- */
const SW=D.sw;const swNow=()=>SW.acc+(SW.run?Date.now()-SW.start:0);
const fms=ms=>{const c=Math.floor(ms/10),h=Math.floor(c/360000),m=Math.floor(c/6000)%60,s=Math.floor(c/100)%60;return (h?pad(h)+':':'')+pad(m)+':'+pad(s)+'.'+pad(c%100)};
R.stopwatch=()=>{
  main.innerHTML=`<section class="screen"><div class="stage"><div class="disp" id="dsw"></div></div>
  <div class="ctl" style="padding-bottom:clamp(14px,6vh,60px)"><div class="row" style="gap:14px"><button class="btn" id="wl" style="min-width:122px"></button><button class="btn p" id="wgo"></button></div></div></section>
  <div class="below" id="lapw"></div>`;
  const d=Display($('#dsw'),[{k:'h',wf:.82},'col',{k:'m',wf:.82},'col',{k:'s',wf:.82},{k:'c',wf:.82,hf:.48,sm:1}]);DISP=[d];
  const ui=()=>{
    $('#wgo').innerHTML=SW.run?I('pause')+'Pause':I('play')+(SW.acc?'Resume':'Start');
    $('#wl').innerHTML=SW.run?'Lap':I('reset')+'Reset';$('#wl').disabled=!SW.run&&!SW.acc;
    const L=SW.laps;
    $('#lapw').innerHTML=L.length?`<div class="panel"><h2>Laps<span class="hact"><button class="mini-btn" id="lapcsv">${I('chart')}Export CSV</button><button class="mini-btn" id="lapcp">Copy</button></span></h2><table><thead><tr><th>${'Lap'}</th><th>${'Lap Time'}</th><th>${'Total'}</th></tr></thead><tbody>${L.map((x,i)=>`<tr><td>${'Lap'} ${i+1}</td><td>${fms(x-(L[i-1]||0))}</td><td>${fms(x)}</td></tr>`).reverse().join('')}</tbody></table></div>`:'';
  };
  ui();
  $('#wgo').onclick=()=>{if(SW.run){SW.acc=swNow();SW.run=false}else{SW.start=Date.now();SW.run=true}save();ui()};
  const lapRows=()=>[['Lap','Lap time','Total','Lap ms','Total ms'],...SW.laps.map((x,i)=>[i+1,fms(x-(SW.laps[i-1]||0)),fms(x),x-(SW.laps[i-1]||0),x])];
  $('#lapw').onclick=e=>{if(e.target.closest('#lapcsv'))csvDownload('stopwatch-laps.csv',lapRows());if(e.target.closest('#lapcp'))copyText(lapRows().map(r=>r.join(',')).join('\n'),'Laps copied')};
  $('#wl').onclick=()=>{if(SW.run)SW.laps.push(swNow());else{SW.acc=0;SW.laps=[]}save();ui();tick()};
  return()=>{const e=swNow(),s=Math.floor(e/1000);d.set('h',pad(Math.floor(s/3600)%100));d.set('m',pad(Math.floor(s%3600/60)));d.set('s',pad(s%60));d.set('c',pad(Math.floor(e/10)%100))};
};

/* ---- countdown ---- */
const CD=D.cd;
if(!Array.isArray(D.mydates))D.mydates=[];
function nextMidnight(){const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate()+1).getTime()}
if(CD.key){CD.title=CD.title||'Countdown';CD.key=''}
if(!CD.at){CD.at=nextMidnight();CD.title='Midnight'}
const cdTitle=()=>CD.title||'Countdown';
/* my dates: [{id,name,date:'YYYY-MM-DD',time:'HH:MM',yearly}] */
function myNext(m,now){const [y,mo,d]=m.date.split('-').map(Number),[h,mi]=(m.time||'00:00').split(':').map(Number);let x=new Date(y,mo-1,d,h,mi);if(m.yearly){x=new Date(now.getFullYear(),mo-1,d,h,mi);if(x<=now)x=new Date(now.getFullYear()+1,mo-1,d,h,mi)}return x}
/* country holidays from Nager.Date (free, no key), cached in the browser */
const HAPI='https://date.nager.at/api/v3/';
const hcache=(()=>{try{return JSON.parse(localStorage.getItem('afc.hol')||'{}')}catch(e){return {}}})();
const hsave=()=>{try{localStorage.setItem('afc.hol',JSON.stringify(hcache))}catch(e){}};
async function hFetch(path,key,maxAge){const c=hcache[key];if(c&&Date.now()-c.t<maxAge)return c.v;const r=await fetch(HAPI+path);if(!r.ok)throw new Error(r.status);const v=await r.json();hcache[key]={t:Date.now(),v};hsave();return v}
const hCountries=()=>hFetch('AvailableCountries','countries',7*864e5);
const hHolidays=cc=>hFetch('NextPublicHolidays/'+encodeURIComponent(cc),'h_'+cc,12*36e5);
R.countdown=()=>{
  main.innerHTML=`<section class="screen"><div class="cdh"><h2 id="cdt"></h2><p id="cdu"></p></div><div class="stage"><div class="disp" id="dcd"></div></div>
  <div class="ctl" style="padding-bottom:clamp(14px,5vh,50px)"><div class="row"><button class="btn" id="cdnew">${I('plus')}New countdown</button><button class="btn" id="cdshare">${I('share')}Share</button></div></div></section>
  <div class="below">
  <div class="panel"><h2>Upcoming dates</h2>
   <div class="hcrow"><label for="hcsel">Public holidays for</label><select id="hcsel" class="inp"><option value="">None – only my dates</option></select></div>
   <p class="hnote" id="hnote" style="display:none"></p>
   <table class="hol"><thead><tr><th>Name</th><th>Date</th><th>Days left</th><th><span class="sr">Actions</span></th></tr></thead><tbody id="holb"></tbody></table>
   <p class="hnote">Holiday data from <a href="https://date.nager.at" target="_blank" rel="noopener">Nager.Date</a>. Not every country is available; add missing dates as your own.</p></div></div>`;
  const big=()=>{const s=Math.max(0,Math.ceil((CD.at-Date.now())/1000));return Math.floor(s/86400)>99};
  let three=big();
  const mk=()=>Display($('#dcd'),[{k:'d',wf:three?1.12:.85,lab:'Days'},{k:'h',wf:.85,lab:'Hours'},{k:'m',wf:.85,lab:'Minutes'},{k:'s',wf:.85,lab:'Seconds'}]);
  let d=mk();DISP=[d];
  let hlist=[];
  const fmtD=x=>x.toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  const table=()=>{
    const now=new Date(),rows=[];
    for(const m of D.mydates){const x=myNext(m,now);if(x>now)rows.push({x,name:m.name,mine:m.id,yearly:m.yearly})}
    for(const h of hlist){const [y,mo,dd]=String(h.date).split('-').map(Number),x=new Date(y,mo-1,dd);if(x>now)rows.push({x,name:h.name||h.localName||'Holiday',cc:h.countryCode||S.hc})}
    rows.sort((a,b)=>a.x-b.x);
    $('#holb').innerHTML=rows.length?rows.map((r,i)=>`<tr data-i="${i}" tabindex="0"><td>${esc(r.name)} <span class="tag">${r.mine?(r.yearly?'Mine · yearly':'Mine'):esc(r.cc)}</span></td><td>${fmtD(r.x)}</td><td>${Math.max(0,Math.ceil((r.x-now)/864e5))} days</td><td>${r.mine?`<button class="x" data-del="${r.mine}" aria-label="Delete ${esc(r.name)}">${I('trash')}</button>`:''}</td></tr>`).join('')
      :`<tr><td colspan="4" class="empty">No upcoming dates yet. Tap “New countdown” and keep “Save to my dates” on${S.hc?'':', or pick a country to see its public holidays'}.</td></tr>`;
    table.rows=rows;
  };
  const note=t=>{const n=$('#hnote');n.textContent=t;n.style.display=t?'':'none'};
  const loadHol=async()=>{
    hlist=[];table();if(!S.hc){note('');return}
    note('Loading holidays…');
    try{const v=await hHolidays(S.hc);hlist=Array.isArray(v)?v:[];note(hlist.length?'':'No public holidays found for the next 12 months.')}
    catch(e){note('Could not load holidays right now (offline or blocked). Your own dates still show.')}
    if(D.page==='countdown')table();
  };
  const loadCountries=async()=>{
    const sel=$('#hcsel');
    try{const list=(await hCountries()).slice().sort((a,b)=>String(a.name).localeCompare(String(b.name)));
      sel.innerHTML='<option value="">None – only my dates</option>'+list.map(c=>`<option value="${esc(c.countryCode)}">${esc(c.name)}</option>`).join('')}
    catch(e){if(S.hc)sel.insertAdjacentHTML('beforeend',`<option value="${esc(S.hc)}">${esc(S.hc)}</option>`)}
    sel.value=S.hc||'';
  };
  const head=()=>{$('#cdt').textContent=cdTitle();$('#cdu').textContent='until '+new Date(CD.at).toLocaleString(LOC(),{dateStyle:'long',...(new Date(CD.at).getHours()||new Date(CD.at).getMinutes()?{timeStyle:'short'}:{})});
    table()};
  const setTo=(at,title)=>{CD.at=at;CD.key='';CD.title=title||'';CD.fired=0;save();const tb=big();if(tb!==three){three=tb;d=mk();DISP=[d];fitAll()}head();tick();scrollTo({top:0,behavior:'smooth'})};
  head();loadCountries().then(loadHol);
  $('#hcsel').onchange=e=>{S.hc=e.target.value;save();loadHol()};
  $('#cdshare').onclick=async()=>{const base=/github\.io$/.test(location.hostname)?location.origin+location.pathname:'https://phu024.github.io/flip-clock/';
    const url=base+'?cd='+CD.at+'&t='+encodeURIComponent(cdTitle())+'#countdown';
    if(navigator.share&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)){try{await navigator.share({title:cdTitle(),text:'Countdown to '+cdTitle(),url});return}catch(e){if(e&&e.name==='AbortError')return}}
    copyText(url,'Countdown link copied')};
  const openCreate=()=>{
    openSheet(`<div class="shd"><h3>New countdown</h3><button data-close>${I('x')}</button></div><div id="cdp">
     <div class="psec" style="margin-top:6px">${I('bolt')}Quick</div><div class="pills"><button class="pill" data-ms="300000">5 min</button><button class="pill" data-ms="900000">15 min</button><button class="pill" data-ms="3600000">1 hour</button><button class="pill" data-ms="86400000">1 day</button><button class="pill" data-q="noon">${I('noon')}Noon</button><button class="pill" data-q="eve">${I('eve')}6 PM</button><button class="pill" data-q="mid">${I('moon2')}Midnight</button></div>
     <div class="sec">Or pick a date</div>
     <form id="cdf"><label><span class="fl">Name</span><input class="inp" id="cdn" maxlength="60" placeholder="e.g. Exam day, Trip to Japan"></label>
      <div class="f2" style="margin-top:12px"><label><span class="fl">Date</span><input class="inp" type="date" id="cdd" required></label><label><span class="fl">Time</span><input class="inp" type="time" id="cdtm" value="00:00"></label></div>
      <div class="grp" style="background:var(--fill)"><label class="it"><span>Save to my dates</span><input type="checkbox" class="sw" id="cdsave" checked></label><label class="it"><span>Repeat every year</span><input type="checkbox" class="sw" id="cdyr"></label></div>
      <button class="btn p" style="width:100%;margin-top:16px">Start countdown</button></form></div>`);
    const t=new Date();t.setDate(t.getDate()+7);$('#cdd').value=dkey(t);
    $('#cdf').onsubmit=e=>{e.preventDefault();const ds=$('#cdd').value,ts=$('#cdtm').value||'00:00',[y,m,dd]=ds.split('-').map(Number),[h,mi]=ts.split(':').map(Number);if(!y)return;
      const name=$('#cdn').value.trim()||'My countdown',yearly=$('#cdyr').checked;let at=new Date(y,m-1,dd,h||0,mi||0).getTime();
      if(at<=Date.now()&&!yearly){toast('Pick a date in the future');return}
      const keep=$('#cdsave').checked;if(keep){const it={id:Date.now(),name,date:ds,time:ts,yearly};D.mydates.push(it);at=myNext(it,new Date()).getTime()}
      closeSheet();setTo(at,name);toast(keep?'Countdown started and saved':'Countdown started')};
    $('#cdp').addEventListener('click',e=>{const b=e.target.closest('.pill');if(!b)return;const n=new Date();
      if(b.dataset.ms)setTo(Date.now()+ +b.dataset.ms,b.textContent.trim());
      else{const hr={mid:24,noon:12,eve:18}[b.dataset.q];let x=new Date(n.getFullYear(),n.getMonth(),n.getDate(),hr,0,0);if(x<=n)x.setDate(x.getDate()+1);setTo(x.getTime(),b.textContent.trim())}
      closeSheet()});
    setTimeout(()=>$('#cdn')&&$('#cdn').focus(),250);
  };
  $('#cdnew').onclick=openCreate;
  tapEdit($('#dcd').parentElement,'New countdown',openCreate);
  const pick=tr=>{const r=table.rows&&table.rows[+tr.dataset.i];if(r)setTo(r.x.getTime(),r.name)};
  $('#holb').onclick=e=>{const del=e.target.closest('[data-del]');if(del){D.mydates=D.mydates.filter(m=>m.id!==+del.dataset.del);save();table();return}const tr=e.target.closest('tr[data-i]');if(tr)pick(tr)};
  $('#holb').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('tr[data-i]')){e.preventDefault();pick(e.target)}};
  return now=>{const s=Math.max(0,Math.ceil((CD.at-now.getTime())/1000)),dd=Math.floor(s/86400);d.set('d',three?String(dd).padStart(3,'0'):pad(dd));d.set('h',pad(Math.floor(s%86400/3600)));d.set('m',pad(Math.floor(s%3600/60)));d.set('s',pad(s%60))};
};

/* ---- alarm ---- */
const dayN=()=>['S','M','T','W','T','F','S'];
const dayL=()=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function repTxt(ds){if(!ds.length)return 'Once';if(ds.length===7)return 'Every day';const s=[...ds].sort().join();if(s==='1,2,3,4,5')return 'Weekdays';if(s==='0,6')return 'Weekends';return [...ds].sort().map(i=>dayL()[i]).join(' ')}
const hm=(h,m)=>S.h24?`${pad(h)}:${pad(m)}`:`${pad(h%12||12)}:${pad(m)}<small>${h<12?'AM':'PM'}</small>`;
function renderAlarms(){
  const L=[...D.alarms].sort((a,b)=>a.h*60+a.m-(b.h*60+b.m));const el=$('#alist');if(!el)return;
  el.innerHTML=(D.snz?`<li><div class="ai"><div class="at" style="font-size:22px">${'Snoozed'} · ${fmtT(new Date(D.snz))}</div></div><button class="x" data-snz aria-label="${'Cancel'}">${I('x')}</button></li>`:'')+
  (L.length?L.map(a=>`<li data-id="${a.id}" class="${a.on?'':'off'} tapli"><div class="ai"><div class="at">${hm(a.h,a.m)}</div><div>${esc(a.l||'Alarm')} · ${repTxt(a.days)}</div></div><input type="checkbox" class="sw" ${a.on?'checked':''} aria-label="${'On/off'}"><button class="x" aria-label="${'Delete'}">${I('trash')}</button></li>`).join(''):(D.snz?'':`<li class="empty">${'No alarms set.'}</li>`));
}
function openAlarm(edit){
  const n=new Date(),A=edit?{h:edit.h,m:edit.m,days:[...edit.days],l:edit.l}:{h:n.getHours(),m:n.getMinutes(),days:[],l:''};
  openSheet(`<div class="shd"><h3>${edit?'Edit alarm':'New alarm'}</h3><button data-close>${I('x')}</button></div>
   <div class="stepper"><div class="c"><button data-s="h+" aria-label="Hour up">${I('plus')}</button><b id="ah"></b><button data-s="h-" aria-label="Hour down">${I('minus')}</button><label>Hour</label></div><span class="sep">:</span><div class="c"><button data-s="m+" aria-label="Minute up">${I('plus')}</button><b id="am"></b><button data-s="m-" aria-label="Minute down">${I('minus')}</button><label>Minute</label></div></div>
   <div class="row" style="margin:-6px 0 14px"><label class="fl" style="margin:0" for="atime">Or type it:</label><input class="inp" type="time" id="atime" style="width:auto;min-height:38px"></div>
   <label><span class="fl">Label</span><input class="inp" id="al" maxlength="40" placeholder="(Optional)"></label>
   <div class="rl" style="margin-top:16px"><span>Repeat</span><span id="arep"></span></div>
   <div class="days" id="adays">${dayN().map((x,i)=>`<button data-d="${i}" aria-label="${dayL()[i]}">${x}</button>`).join('')}</div>
   <div class="row">${edit?`<button class="btn" id="adel" style="flex:1">${I('trash')}Delete</button>`:''}<button class="btn p" id="aadd" style="flex:2">${I('alarm')}${edit?'Save':'Add alarm'}</button></div>`);
  $('#al').value=A.l;
  const ui=()=>{$('#ah').innerHTML=S.h24?pad(A.h):`${pad(A.h%12||12)} <small>${A.h<12?'AM':'PM'}</small>`;$('#am').textContent=pad(A.m);$('#atime').value=pad(A.h)+':'+pad(A.m);$('#arep').textContent=repTxt(A.days);$$('#adays button').forEach(b=>{const on=A.days.includes(+b.dataset.d);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
  ui();
  let hold;const step=x=>{if(x==='h+')A.h=(A.h+1)%24;if(x==='h-')A.h=(A.h+23)%24;if(x==='m+')A.m=(A.m+1)%60;if(x==='m-')A.m=(A.m+59)%60;ui()};
  $$('#sheetBody .stepper button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();step(b.dataset.s);clearInterval(hold);let k=0;hold=setInterval(()=>{if(++k>3)step(b.dataset.s)},110)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearInterval(hold);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();step(b.dataset.s)}}});
  $('#atime').onchange=e=>{const [h,m]=e.target.value.split(':').map(Number);if(!isNaN(h)){A.h=h;A.m=m||0;ui()}};
  $('#adays').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.d;A.days=A.days.includes(i)?A.days.filter(x=>x!==i):[...A.days,i];ui()};
  $('#aadd').onclick=()=>{const l=$('#al').value.trim();if(edit)Object.assign(edit,{h:A.h,m:A.m,days:[...A.days],l,on:true,last:''});else D.alarms.push({id:Date.now(),h:A.h,m:A.m,days:[...A.days],l,on:true,last:''});unlock();save();closeSheet();renderAlarms();toast(edit?'Alarm saved':'Alarm added for '+(S.h24?pad(A.h)+':'+pad(A.m):(A.h%12||12)+':'+pad(A.m)+' '+(A.h<12?'AM':'PM')))};
  const del=$('#adel');if(del)del.onclick=()=>{D.alarms=D.alarms.filter(a=>a!==edit);save();closeSheet();renderAlarms();toast('Alarm deleted')};
}
R.alarm=()=>{
  main.innerHTML=`<section class="screen"><div class="stage"><div class="disp" id="da"></div></div>
  <div class="ctl" style="padding-bottom:clamp(14px,5vh,50px)"><button class="btn" id="anew">${I('alarm')}Add Alarm</button><p class="empty" id="anext" style="padding:0"></p></div></section>
  <div class="below"><div class="panel"><h2>Alarms</h2><ul class="al" id="alist"></ul><p class="empty" style="font-size:12.5px;padding:10px 0 0">Tap an alarm to edit it. Alarms only ring while this page is open in your browser.</p></div></div>`;
  const d=Display($('#da'),clockSpec());DISP=[d];
  renderAlarms();
  $('#anew').onclick=()=>openAlarm();
  tapEdit($('#da').parentElement,'Add an alarm',()=>openAlarm());
  $('#alist').onclick=e=>{if(e.target.closest('[data-snz]')){D.snz=0;save();renderAlarms();return}const li=e.target.closest('li[data-id]');if(!li)return;const id=+li.dataset.id,a=D.alarms.find(a=>a.id===id);
    if(e.target.closest('.x')){D.alarms=D.alarms.filter(x=>x.id!==id);save();renderAlarms()}
    else if(e.target.matches('.sw')){a.on=e.target.checked;a.last='';save();renderAlarms()}
    else if(a)openAlarm(a)};
  let lm=-1;
  return now=>{updClock(d,now);if(now.getMinutes()!==lm){lm=now.getMinutes();const on=D.alarms.filter(a=>a.on);let txt='';
    if(on.length){const cur=now.getHours()*60+now.getMinutes(),dow=now.getDay();let best=null;
      for(const a of on)for(let k=0;k<8;k++){const dd=(dow+k)%7;if(a.days.length&&!a.days.includes(dd))continue;const diff=k*1440+a.h*60+a.m-cur;if(diff<=0)continue;if(!best||diff<best[0])best=[diff,a];break}
      if(best){const dh=Math.floor(best[0]/60),dm=best[0]%60;txt=`Next alarm in ${dh} h ${dm} min`}}
    $('#anext').textContent=txt}};
};

/* ---------------- settings sheet ---------------- */
function openSheet(html){$('#sheetBody').innerHTML=html;const h=$('#sheetBody h3');$('#sheet .sheet').setAttribute('aria-label',h?h.textContent:'Dialog');$$('#sheetBody [data-close]').forEach(b=>b.hasAttribute('aria-label')||b.textContent.trim()||b.setAttribute('aria-label','Close'));$('#sheet').classList.add('on');document.body.style.overflow='hidden'}
function closeSheet(){$('#sheet').classList.remove('on');document.body.style.overflow=''}
$('#sheet').addEventListener('click',e=>{if(e.target.classList.contains('scrim')||e.target.closest('[data-close]'))closeSheet()});
const TH={dark:['#000','#101010','#dbdbdb'],light:['#f5f5f7','#fff','#000'],midnight:['#070b16','#121b30','#e3e9ff'],sand:['#f1ece3','#fffdf8','#2b2620']};
const ACCENTS=[['Theme default (auto)',''],['Red','#ff453a'],['Orange','#ff9f0a'],['Yellow','#e6b800'],['Green','#30d158'],['Teal','#14b8b8'],['Indigo','#5e5ce6'],['Purple','#bf5af2'],['Pink','#ff375f'],['Graphite','#8e8e93']];
let settingsMoreOpen=false;
function openSettings(){
  const p=D.page,tg=(k,lb,obj='S')=>`<label class="it"><span>${lb}</span><input type="checkbox" class="sw" data-t="${obj}.${k}" ${(obj==='S'?S:SS)[k]?'checked':''}></label>`;
  const stp=(k,lb,mn,mx)=>`<div class="it"><span>${lb}</span><div class="stp"><button data-st="${k}" data-d="-1" data-mn="${mn}" data-mx="${mx}">−</button><b id="st_${k}">${SS[k]}</b><button data-st="${k}" data-d="1" data-mn="${mn}" data-mx="${mx}">+</button></div></div>`;
  const seg=(k,opts)=>`<div class="seg" style="display:flex">${opts.map(([v,l])=>`<button data-sg="${k}" data-v="${v}" class="${S[k]===v?'on':''}" style="flex:1;justify-content:center">${l}</button>`).join('')}</div>`;
  const snd=`<div class="sec">${p==='study'?'Sound & notifications':'Alarm sound'}</div><div class="grp">${p==='study'?tg('beep','Sound alert','SS'):''}<div class="it"><span>${'Select Sound'}</span><select id="ssnd" aria-label="Sound">${SOUNDS.map(s=>`<option value="${s[0]}" ${S.sound===s[0]?'selected':''}>${s[1]}</option>`).join('')}</select></div><div class="it"><span>${'Volume'}</span><input type="range" id="svol" aria-label="Volume" min="0" max="100" value="${S.vol}" style="max-width:55%"><output id="svolo">${S.vol}%</output></div><div class="it"><span>${'Test sound'}</span><button class="btn" id="stest" style="min-height:34px;padding:0 16px;font-size:14px">${I('play')}${'Play'}</button></div>${p==='study'?tg('tick','Ticking sound while focusing','SS'):''}</div>`;
  const look=(radius)=>`<div class="sec">${p==='clock'||p==='time'||p==='alarm'?'Clock style':'Appearance'}</div><div class="grp"><div class="it"><span>${'Layout'}</span></div><div style="padding:0 0 12px">${seg('layout',[['auto','Auto'],['horizontal','Horizontal'],['vertical','Vertical']])}</div><div class="it"><span>${'Size'}</span><input type="range" id="ssize" aria-label="Size" min="50" max="150" step="5" value="${S.size}" style="max-width:55%"><output id="ssizeo">${S.size}%</output></div>${radius?`<div class="it"><span>${'Corner Radius'}</span><input type="range" id="srad" aria-label="Corner radius" min="0" max="60" value="${S.radius}" style="max-width:55%"><output id="srado">${S.radius}px</output></div>`:''}</div>`;
  const hrs=sel=>Array.from({length:24},(_,h)=>`<option value="${h}" ${sel===h?'selected':''}>${S.h24?pad(h)+':00':((h%12||12)+' '+(h<12?'AM':'PM'))}</option>`).join('');
  const general=`<div class="sec">General</div><div class="grp">${tg('wake','Keep screen on')}<div class="it"><span>Keyboard shortcuts</span><button class="btn" id="keysb" style="min-height:34px;padding:0 16px;font-size:14px">${I('keyboard')}Show</button></div>${tg('notify','Desktop notifications')}${tg('dim','Dim the screen at night')}
   <div class="it" id="dimset" style="${S.dim?'':'display:none'}"><span class="dimr">From <select id="dimf" aria-label="Dim from" class="s2">${hrs(S.dimFrom)}</select> to <select id="dimt" aria-label="Dim until" class="s2">${hrs(S.dimTo)}</select></span></div>
   <div class="it" id="dimset2" style="${S.dim?'':'display:none'}"><span>Dimming</span><input type="range" id="dimlvl" aria-label="Dimming amount" min="10" max="90" step="5" value="${S.dimLvl}" style="max-width:55%"><output id="dimlvlo">${S.dimLvl}%</output></div>
   ${installEvt?`<div class="it"><span>Install as an app</span><button class="btn" id="inst" style="min-height:34px;padding:0 16px;font-size:14px">Install</button></div>`:''}</div>`;
  const chime=`<div class="sec">Chime</div><div class="grp">${tg('chime','Chime every hour')}${tg('speak','Speak the time every hour')}<div class="it"><span>Speak the time now</span><button class="btn" id="spknow" style="min-height:34px;padding:0 16px;font-size:14px">${I('play')}Speak</button></div></div>`;
  /* essentials first; everything else lives under "More settings" */
  let main_='',more='';
  const flip=`<div class="sec">Flip style</div><div class="sws three sm" id="sfl">${[['simple','Simple'],['standard','Standard'],['pro','Professional']].map(([k,l])=>`<button class="swo${S.flip===k?' on':''}" data-fl="${k}"><i><span style="${k==='standard'?'background:linear-gradient(#1c1c1c,#141414)':k==='pro'?'background:linear-gradient(#1c1c1c 0 48%,#000 48% 52%,#121212 52%)':''}">12</span></i>${l}</button>`).join('')}</div>`;
  if(p==='clock'||p==='time'){main_=`<div class="sec">Clock display</div><div class="grp">${tg('h24','Use 24-Hour Format')}${tg('sec','Show Seconds')}${tg('date','Show Date & Day')}</div>`;more=flip+look(1)+chime}
  else if(p==='alarm'){main_=`<div class="sec">Clock display</div><div class="grp">${tg('h24','Use 24-Hour Format')}</div>`+snd;more=flip+look(1)}
  else if(p==='study'){main_=`<div class="sec">Session length (minutes)</div><div class="pre3" id="spre">${[[25,5,15,'Classic'],[15,3,9,'Short'],[50,10,30,'Long']].map(a=>`<button data-p="${a.slice(0,3)}" class="${SS.work===a[0]&&SS.short===a[1]&&SS.long===a[2]?'on':''}">${a[3]} (${a.slice(0,3).join('-')})</button>`).join('')}</div><div class="grp" style="margin-top:10px">${stp('work','Work',1,180)}${stp('short','Short break',1,60)}${stp('long','Long break',1,90)}</div>`;
    more=`<div class="sec">Goals</div><div class="grp">${stp('every','Sessions before long break',1,10)}${stp('goal','Daily goal (sessions)',1,24)}</div>`+snd+`<div class="sec">Behavior</div><div class="grp">${tg('autoBreak','Auto-start breaks','SS')}${tg('autoWork','Auto-start work','SS')}${tg('autoCheck','Auto-check tasks when done','SS')}</div>`+flip+look(0)}
  else if(p==='timer'||p==='countdown'){main_=snd.replace('Alarm sound','Alert sound');more=flip+look(0)}
  else{more=flip+look(0)}
  openSheet(`<div class="shd"><h3>${p==='study'?'Study Timer Settings':'Settings'}</h3><button data-close aria-label="Close Settings">${I('x')}</button></div>
   <div class="sec">Theme</div><div class="sws sm" id="sth">${Object.entries(TH).map(([k,c])=>`<button class="swo${S.theme===k?' on':''}" data-th="${k}"><i style="background:${c[0]}"><span style="background:${c[1]};color:${c[2]};box-shadow:0 4px 10px rgba(0,0,0,.18)">12</span></i>${{dark:'Dark',light:'Light',midnight:'Midnight',sand:'Sand'}[k]}</button>`).join('')}</div>
   <div class="sec">Color</div><div class="acc" id="sacc">${ACCENTS.map(([n,c])=>`<button data-ac="${c}" class="${(S.accent||'')===c?'on':''}" style="--c:${c||'var(--accent-def)'}" aria-label="${n}" title="${n}">${c?'':'<b class="auto">A</b>'}</button>`).join('')}<label class="${S.accent&&!ACCENTS.some(a=>a[1]===S.accent)?'on':''}" title="Custom color"><input type="color" id="sacx" value="${S.accent||'#2f7cf6'}" aria-label="Custom color"></label></div>
   ${main_}
   <details class="more" ${settingsMoreOpen?'open':''}><summary>More settings</summary>${more}${general}
   <div class="grp" style="margin-top:12px"><div class="it"><span>Tips for getting started</span><button class="btn" id="tipsb" style="min-height:34px;padding:0 16px;font-size:14px">Show</button></div></div>
   <button class="btn" id="sreset2" style="width:100%;margin-top:18px">Reset to Defaults</button></details>`);
  $('#sheetBody details.more').addEventListener('toggle',e=>{settingsMoreOpen=e.target.open});
  const B=$('#sheetBody');
  B.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.ac!==undefined){S.accent=b.dataset.ac;applyTheme();save();$$('#sacc button,#sacc label').forEach(x=>x.classList.toggle('on',x===b))}
    else if(b.dataset.th){S.theme=b.dataset.th;applyTheme();save();openSettings()}
    else if(b.dataset.fl){S.flip=b.dataset.fl;applyTheme();save();openSettings()}
    else if(b.dataset.sg){S[b.dataset.sg]=b.dataset.v;save();fitAll();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}
    else if(b.dataset.st){const k=b.dataset.st;SS[k]=Math.min(+b.dataset.mx,Math.max(+b.dataset.mn,SS[k]+ +b.dataset.d));$('#st_'+k).textContent=SS[k];studyChanged(k)}
    else if(b.dataset.p){const [w,s,l]=b.dataset.p.split(',').map(Number);Object.assign(SS,{work:w,short:s,long:l});studyChanged('work');openSettings()}
    else if(b.id==='stest'){unlock();play(S.sound)}
    else if(b.id==='spknow')speakTime();
    else if(b.id==='keysb')openKeys();
    else if(b.id==='tipsb')openTips();
    else if(b.id==='inst'&&installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;openSettings()})}
    else if(b.id==='sreset2'){Object.assign(S,clone(SDEF));Object.assign(SS,clone(SDEF.study));S.study=SS;applyTheme();save();show(D.page,true);openSettings()}};
  B.onchange=e=>{const el=e.target;
    if(el.dataset.t){const [o,k]=el.dataset.t.split('.');(o==='S'?S:SS)[k]=el.checked;save();if(D.page==='alarm')renderAlarms();
      if(k==='wake')applyWake();
      if(k==='dim'){$('#dimset').style.display=$('#dimset2').style.display=el.checked?'':'none';applyDim(new Date())}
      if(k==='notify'&&el.checked)askNotify().then(ok=>{if(!ok){S.notify=false;el.checked=false;save()}});
      if(k==='speak'&&el.checked)speakTime();
      tick()}
    if(el.id==='dimf'||el.id==='dimt'){S[el.id==='dimf'?'dimFrom':'dimTo']=+el.value;save();applyDim(new Date())}
    if(el.id==='ssnd'){S.sound=el.value;save();unlock();play(S.sound)}};
  B.oninput=e=>{const el=e.target;
    if(el.id==='sacx'){S.accent=el.value;applyTheme();save();$$('#sacc button').forEach(x=>x.classList.remove('on'));el.parentElement.classList.add('on')}
    if(el.id==='dimlvl'){S.dimLvl=+el.value;$('#dimlvlo').value=S.dimLvl+'%';save();applyDim(new Date(),true)}
    if(el.id==='svol'){S.vol=+el.value;$('#svolo').value=S.vol+'%';save()}
    if(el.id==='ssize'){S.size=+el.value;$('#ssizeo').value=S.size+'%';fitAll();save()}
    if(el.id==='srad'){S.radius=+el.value;$('#srado').value=S.radius+'px';applyTheme();save()}};
}
function studyChanged(k){if(!ST.run&&(k===ST.mode||k==='work'||k==='short'||k==='long'))ST.rem=stLen(ST.mode);save();if(D.page==='study'&&R._study)R._study();tick()}
$('#setBtn').onclick=()=>openSettings();

/* ---------------- router & tick ---------------- */
let upd=null;
function show(p,force){
  if(!PT[p])p='clock';const was=D.page;D.page=p;save();
  if(was!==p||force||!upd){DISP=[];upd=R[p]();}
  const pt=PT[p];$('#ptitle').innerHTML=I(pt[1])+`<span>${esc(pt[3])}</span>`;
  $$('#tabbar button').forEach(b=>b.classList.toggle('on',b.dataset.p===(p==='time'?'clock':p)));
  if(p!=='study')document.body.style.removeProperty('--mc');
  if(was!==p)scrollTo(0,0);
  requestAnimationFrame(()=>{fitAll();tick()});
}
let lastSec=-1,lastChime='';
function inNight(h){const f=S.dimFrom,t=S.dimTo;return f===t?false:f>t?(h>=f||h<t):(h>=f&&h<t)}
function applyDim(now,preview){const on=S.dim&&(inNight(now.getHours())||preview),el=$('#dim'),v=on?(S.dimLvl/100*.85).toFixed(2):'0';if(el.style.opacity!==v)el.style.opacity=v;if(preview&&!inNight(now.getHours())){clearTimeout(applyDim.t);applyDim.t=setTimeout(()=>applyDim(new Date()),1200)}}
function setTitle(now,ms){
  if(ringIv)return;const hms=r=>{const s=Math.max(0,Math.ceil(r/1000));return (s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)};
  let t;const run=D.timers.filter(x=>x.run).sort((a,b)=>a.end-b.end)[0];
  if(D.page==='stopwatch'&&SW.run)t=fms(swNow()).replace(/\.\d\d$/,'')+' · Stopwatch';
  else if(D.page==='study'&&ST.run)t=hms(ST.end-ms)+' · '+MODES[ST.mode][1];
  else if(TM.run)t=hms(TM.end-ms)+' · Timer';
  else if(ST.run)t=hms(ST.end-ms)+' · '+MODES[ST.mode][1];
  else if(run)t=hms(run.end-ms)+' · '+run.l;
  else if(SW.run)t=fms(swNow()).replace(/\.\d\d$/,'')+' · Stopwatch';
  else if(D.page==='countdown'){const s=Math.max(0,Math.ceil((CD.at-ms)/1000)),d=Math.floor(s/86400);t=(d?d+'d ':'')+pad(Math.floor(s%86400/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60)+' · '+cdTitle()}
  else if(D.page==='clock'||D.page==='alarm'||D.page==='time')t=fmtT(D.page==='time'&&D.wsel?tzDate(D.wsel,now):now)+' · Flip Clock';
  else t=PT[D.page][3]+' · Flip Clock';
  if(document.title!==t)document.title=t;
}
function tick(){
  const now=new Date(),ms=now.getTime();
  if(TM.run&&ms>=TM.end){TM.run=false;TM.rem=0;save();ring("Time's up!",'Timer '+fms(TM.total).replace(/\.\d\d$/,''),'timer');R._timer&&D.page==='timer'&&R._timer()}
  if(ST.run&&ms>=ST.end)stDone();
  if(ST.run&&SS.tick&&now.getSeconds()!==lastSec&&ST.mode==='work')play('tick');
  if(now.getSeconds()!==lastSec){lastSec=now.getSeconds();
    const dk=dkey(now)+'-'+now.getHours()+':'+now.getMinutes(),dow=now.getDay();
    for(const a of D.alarms)if(a.on&&a.h===now.getHours()&&a.m===now.getMinutes()&&a.last!==dk&&(!a.days.length||a.days.includes(dow))){a.last=dk;if(!a.days.length)a.on=false;save();ring(fmtT(now),a.l||'Alarm','alarm');if(D.page==='alarm')renderAlarms()}
    if(D.snz&&ms>=D.snz){D.snz=0;save();ring(fmtT(now),'Snooze is over','alarm');if(D.page==='alarm')renderAlarms()}
    if(CD.at&&ms>=CD.at&&ms-CD.at<5000&&CD.fired!==CD.at){CD.fired=CD.at;save();ring(cdTitle(),"It's time!",'cd')}
    for(const x of D.timers)if(x.run&&ms>=x.end){x.run=false;x.rem=0;save();ring("Time's up!",x.l,'timer');if(D.page==='timer'&&R._mt)R._mt()}
    if(now.getMinutes()===0&&now.getSeconds()<3){const hk=dkey(now)+now.getHours();if(lastChime!==hk){lastChime=hk;if(S.chime){unlock();play('chime')}if(S.speak)setTimeout(()=>speakTime(now),S.chime?1600:0)}}
    applyDim(now);setTitle(now,ms);
  }
  upd&&upd(now);
}

/* keys */
addEventListener('keydown',e=>{
  if(e.key==='Escape'){if($('#ring').classList.contains('on'))stopRing();else if($('#sheet').classList.contains('on'))closeSheet();else if(document.body.classList.contains('fs'))exitFs();return}
  if(e.target&&e.target.matches&&e.target.matches('input,select,textarea'))return;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if($('#sheet').classList.contains('on'))return;
  const k=e.key.toLowerCase();
  if(k==='s'){speakTime();return}
  if(e.key==='?'){openKeys();return}
  if(e.key===','){openSettings();return}
  if(k==='t'){$('#themeBtn').click();return}
  if(k==='w'){go('time');return}
  if(/^[1-6]$/.test(e.key)){go(PAGES[+e.key-1][0]);return}
  if(k==='l'&&D.page==='stopwatch'&&SW.run){$('#wl').click();return}
  if(k==='r'){const b={study:'#sreset',timer:'#treset',stopwatch:'#wl'}[D.page];if(b&&$(b)&&!$(b).disabled&&!(D.page==='stopwatch'&&SW.run))$(b).click();return}
  if(e.key==='f'||e.key==='F'){document.body.classList.contains('fs')?exitFs():$('#fsBtn').click()}
  if(e.key===' '){const b={study:'#sgo',timer:'#tgo',stopwatch:'#wgo'}[D.page];if(b&&$(b)){e.preventDefault();$(b).click()}}
});

try{const q=new URLSearchParams(location.search),cd=+q.get('cd');if(cd>0){CD.at=cd;CD.key='';CD.title=(q.get('t')||'Countdown').slice(0,60);CD.fired=0;D.page='countdown';save();try{history.replaceState(null,'',location.pathname+'#countdown')}catch(e){}if(location.hash!=='#countdown')try{location.hash='countdown'}catch(e){}}}catch(e){}
renderShell();applyTheme();
if(!S.tipsSeen&&!location.search)setTimeout(()=>{if(!$('#sheet').classList.contains('on'))openTips()},900);
const h0=location.hash.slice(1);show(PT[h0]?h0:D.page||'clock',true);
if(document.fonts)document.fonts.ready.then(fitAll);
let lastF=0;(function loop(t){if(D.page==='stopwatch'||t-lastF>=45){lastF=t;tick()}requestAnimationFrame(loop)})(0);
setInterval(()=>{if(document.hidden)tick()},500);
document.addEventListener('visibilitychange',tick);
applyWake();addEventListener('pointerdown',()=>{if(S.wake&&!WL)applyWake()},{passive:true});
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname)){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
}
