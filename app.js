{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>x*x*(3-2*x);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const mq=matchMedia('(max-width:820px),(orientation:portrait)'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=()=>mq.matches;
history.scrollRestoration='manual';if(!location.hash)scrollTo(0,0);

/* ---------- build project slides and stages ---------- */
const track=$('#track'),slides=PROJECTS.map((p,i)=>{
  const s=el('article','slide'),t=el('div','txt'),h=el('h3');
  h.setAttribute('aria-label',p.title.join(' '));p.title.forEach(l=>{const x=el('span','',l);x.setAttribute('aria-hidden','true');h.append(x)});
  const val=el('p','val',p.value),more=el('button','more','Project details');more.setAttribute('aria-label','Project details: '+p.title.join(' '));more.onclick=()=>openP(p);
  t.append(el('p','meta',p.sector),h,el('hr'),el('p','meta',p.role+', '+p.years),val,el('p','d',p.text),more);
  const c=el('div','card'+(p.photo?' photo':'')),a=el('img'),b=el('img','fin');
  a.src=`assets/art/${p.art}-sketch.webp`;a.alt='';b.src=p.photo||`assets/art/${p.art}-wash.webp`;b.alt=(p.photo?'Photo of ':'Illustrative drawing for ')+p.title.join(' ');
  c.append(a,b);if(!p.photo)c.append(el('span','chip','Illustration'));
  s.append(t,c);track.append(s);return{s,t,c,h,val,p}});
const stages=STAGES.map((d,i)=>{
  const s=el('div','stage'),b=el('div','badge fadeup'),h=el('h3','rv'),u=el('ul','fadeup');
  b.append(el('b','','0'+(i+1)),el('span','',d.label));
  d.head.forEach(l=>{const x=el('span','ln');x.append(el('span','',l));h.append(x)});
  d.list.forEach(l=>u.append(el('li','',l)));
  s.append(b,h,el('p','fadeup',d.text),u);$('#stages').append(s);new Image().src=`assets/art/${d.img}.webp`;return s});

/* ---------- text reveals ---------- */
$$('.split .l').forEach(l=>{const t=l.textContent;l.textContent='';l.setAttribute('aria-hidden','true');for(const c of t)l.append(el('span','ch',c))});
const timers=new Map();
function charsIn(block,on){(timers.get(block)||[]).forEach(clearTimeout);const T=[];timers.set(block,T);
  const f=[...block.querySelectorAll('.fadeup')];
  if(!on){block.querySelectorAll('.ch,.fadeup').forEach(e=>e.classList.remove('in'));return}
  block.querySelectorAll('.l').forEach((l,li)=>[...l.children].forEach((c,i)=>T.push(setTimeout(()=>c.classList.add('in'),li*30+i*8))));
  f.forEach((e,k)=>T.push(setTimeout(()=>e.classList.add('in'),120+k*120)))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.rv,.fadeup').forEach(e=>{if(!e.closest('.copy'))io.observe(e)});
$$('.stats .fadeup').forEach((e,k)=>e.style.transitionDelay=k*.08+.15+'s');

/* ---------- load reveal: staggered bars ---------- */
let introDone=reduced;const cells=$('#cells');
{const W=innerWidth,H=innerHeight,GC=small()?5:10,ST=small()?90:52,BAR=280,DUR=(GC-1)*ST+BAR,c=cells.getContext('2d'),ease=x=>.5-.5*Math.cos(Math.PI*x);
 cells.width=W;cells.height=H;c.fillStyle='#F4EDE4';
 const draw=ms=>{c.clearRect(0,0,W,H);for(let i=0;i<GC;i++){const p=ease(clamp((ms-i*ST)/BAR));if(p<1){const a=Math.round(i*W/GC),b=Math.round((i+1)*W/GC),y=Math.round(p*H);c.fillRect(a,y,b-a,H-y)}}};
 if(reduced)cells.style.display='none';else{draw(0);let begun=false;
  const start=()=>{if(begun)return;begun=true;const t0=performance.now()+150;const loop=n=>{draw(n-t0);if(n-t0<DUR)requestAnimationFrame(loop);else cells.style.display='none'};requestAnimationFrame(loop);setTimeout(()=>introDone=true,150+DUR-250)};
  const im=$('#heroPlate');im.complete?start():(im.onload=im.onerror=start);setTimeout(start,2500)}}

/* ---------- hero: scroll-scrubbed build sequence ---------- */
const HERO=window.HERO_FRAMES||{n:0,fps:12.5,w:1600,h:900};
const T_BUILD=6,T_END=8.6,CAP=small()?28:44,blobs=[],bmp=new Map(),busy=new Set();
const hero=$('#hero'),plate=$('#heroPlate'),cv=$('#heroCv'),cx=cv.getContext('2d'),cA=$('#copyA'),cB=$('#copyB'),scr=$('.scrimL');
let tShow=0,last=0,heroP=0,aOn=false,bOn=false,key='',shown=[-1,-1];
if(HERO.n&&!navigator.connection?.saveData){
  // all frames sit in one file, coarse steps first, so scrubbing works before the download ends
  const name=small()?'mobile':'desktop',sizes=HERO[name];
  const go=async()=>{const r=await fetch(`assets/hero/${name}.bin`);if(!r.ok)return;const rd=r.body.getReader();let k=0,parts=[],have=0,skip=4; // 4-byte file tag first
    
    for(;;){let{done,value}=await rd.read();if(done)break;if(skip){const c=Math.min(skip,value.length);value=value.subarray(c);skip-=c}parts.push(value);have+=value.length;
      if(k<sizes.length&&have>=sizes[k]){const all=new Uint8Array(have);let o=0;for(const p of parts){all.set(p,o);o+=p.length}o=0;
        while(k<sizes.length&&have-o>=sizes[k]){blobs[HERO.order[k]]=new Blob([all.slice(o,o+sizes[k])],{type:'image/webp'});o+=sizes[k++]}
        parts=[all.slice(o)];have-=o}}};
  const run=()=>go().catch(()=>{});plate.complete?run():plate.addEventListener('load',run,{once:true})}
function want(i){if(i<0||i>=HERO.n||bmp.has(i)||busy.has(i)||!blobs[i]||busy.size>=6)return;busy.add(i);
  createImageBitmap(blobs[i]).then(b=>{bmp.set(i,b);for(const k of bmp.keys()){if(bmp.size<=CAP)break;if(!shown.includes(k)&&k!==i){bmp.get(k).close();bmp.delete(k)}}}).catch(()=>{}).finally(()=>busy.delete(i))}
function near(i,dir){for(let k=i;k>=0&&k<HERO.n;k+=dir)if(bmp.has(k))return k;return -1}
function heroFrame(now){
  const r=hero.getBoundingClientRect(),dt=clamp((now-last)/1000,0,.05);last=now;if(r.bottom<0)return;
  heroP=clamp(clamp(-r.top/(r.height-innerHeight))/.82);
  const target=heroP<.42?T_BUILD*heroP/.42:T_BUILD+(T_END-T_BUILD)*(heroP-.42)/.58;
  tShow+=clamp((target-tShow)*(1-Math.exp(-9*dt)),-4*dt,4*dt);if(Math.abs(target-tShow)<.002)tShow=target;
  if(HERO.n){
    const f=Math.min(tShow*HERO.fps,HERO.n-1),i0=Math.floor(f),goal=Math.round(Math.min(target*HERO.fps,HERO.n-1)),d=goal>=i0?1:-1;
    want(i0);want(i0+1);for(let k=1;k<=16;k++)want(i0+d*k);want(i0-d);for(let k=0;k<HERO.n;k+=16)if(bmp.size<14)want(k);
    let a=near(i0,-1),b=near(i0+1,1);if(a<0)a=b;if(b<0)b=a;
    if(a>=0&&tShow>.02){
      const W=Math.round(cv.clientWidth),H=Math.round(cv.clientHeight);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;key=''}
      const m=b===a?0:clamp((f-a)/(b-a)),tr=smooth(clamp((tShow-T_BUILD)/2)),ax=small()?.76-.5*tr:.72,k=`${a}|${b}|${Math.round(m*24)}|${ax.toFixed(3)}`;
      if(k!==key){key=k;shown=[a,b];const A=bmp.get(a),s=Math.max(W/A.width,H/A.height),w=A.width*s,h=A.height*s,x=(W-w)*ax,y=(H-h)/2;
        cx.globalAlpha=1;cx.drawImage(A,x,y,w,h);if(m>.01){cx.globalAlpha=m;cx.drawImage(bmp.get(b),x,y,w,h)}}
      cv.style.opacity=1;plate.style.visibility='hidden'}
    else if(tShow<=.02){cv.style.opacity=0;plate.style.visibility=''}
    scr.style.opacity=1-clamp((tShow-1.2)/2)}
  const o=1-clamp((heroP-.37)/.07);cA.style.opacity=o;cA.style.filter=o<1&&o>0?`blur(${(1-o)*6}px)`:'none';cA.style.visibility=o?'':'hidden';
  if(introDone&&heroP<.4&&!aOn){aOn=true;charsIn(cA,true)}if(heroP>.48&&aOn){aOn=false;charsIn(cA,false)}
  const on=heroP>.58;if(on!==bOn){bOn=on;cB.classList.toggle('on',on);charsIn(cB,on)}}

/* ---------- project gallery ---------- */
const gal=$('#projects'),bar=$('#bar'),N=slides.length;let act=-1,travel=1;
const G='!<>-_\\/[]{}=+*^?#ABCDEFGHJKLMNPRSTUVWXYZ';
function glitch(s){if(reduced)return;const lines=[...s.h.children],total=s.p.title.join('').length,t0=performance.now();
  const step=n=>{const k=clamp((n-t0)/420);let c=0;lines.forEach((l,li)=>{l.textContent='';for(const ch of s.p.title[li]){const done=c++/total<k*1.15-.1||k>=1;const x=el('i','',done||ch===' '?ch:G[Math.random()*G.length|0]);x.style.cssText=done?'font-style:normal':`font-style:normal;opacity:.55;text-shadow:${(1-k)*3}px 0 rgba(242,238,232,.35)`;l.append(x)}});if(k<1)requestAnimationFrame(step);else lines.forEach((l,li)=>l.textContent=s.p.title[li])};requestAnimationFrame(step);
  const v0=performance.now(),cnt=n=>{const k=clamp((n-v0)/900);s.val.textContent=s.p.value.replace(/\d+/g,n=>k<1?String(Math.round(n*(1-(1-k)**3))).padStart(n.length,'0'):n);if(k<1)requestAnimationFrame(cnt)};requestAnimationFrame(cnt)}
function layout(){const pitch=innerWidth*(small()?1:.8);travel=pitch*(N-1);gal.style.height=innerHeight+travel*(small()?1.1:1)+'px'}
layout();let lw=innerWidth;addEventListener('resize',()=>{if(!small()||innerWidth!==lw){lw=innerWidth;layout()}});
function galleryFrame(){const r=gal.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const pitch=travel/(N-1),p=clamp(-r.top/(r.height-innerHeight)),x=-p*travel,iw=innerWidth,rest=small()?iw/2:iw*.63;
  slides.forEach((s,i)=>{const sx=i*pitch+x,vis=sx>-iw*1.1&&sx<iw*1.1;s.s.style.visibility=vis?'':'hidden';if(!vis)return;
    s.s.style.transform=`translate3d(${sx}px,0,0)`;const d=(sx+rest-rest)/iw,rot=reduced?0:clamp(d<0?d*120:d*70,-62,32);
    s.c.style.transformOrigin=d<0?'100% 50%':'0% 50%';s.c.style.transform=`perspective(${iw*.9}px) rotateY(${rot}deg)`;s.t.style.opacity=clamp(1-Math.abs(sx/pitch)*1.1,.12,1)});
  bar.style.transform=`scaleX(${p})`;
  if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5){const a=Math.round(p*(N-1));if(a!==act){act=a;glitch(slides[a]);setTimeout(()=>slides[a].c.classList.add('on'),250)}}}
const goTo=i=>{i=clamp(i,0,N-1);const top=gal.offsetTop+(gal.offsetHeight-innerHeight)*i/(N-1);lenis?lenis.scrollTo(top,{duration:1.1}):scrollTo({top})};
$('#prev').onclick=()=>goTo(act-1);$('#next').onclick=()=>goTo(act+1);

/* ---------- project details ---------- */
const dlg=$('#dlg');
function openP(p){$('#dI').src=p.photo||`assets/art/${p.art}-wash.webp`;$('#dS').textContent=p.sector;$('#dT').textContent=p.title.join(' ');
  $('#dF').replaceChildren(...[['Role',p.role],['Value',p.value],['Years',p.years]].map(([a,b])=>{const d=el('div');d.append(el('dt','',a),el('dd','',b));return d}));
  $('#dL').replaceChildren(...p.scope.map(x=>el('li','',x)));$('#dD').textContent=p.did;$('#dH').textContent=p.hard;$('#dR').textContent=p.result;
  dlg.showModal();dlg.scrollTop=0;$('.dtx').scrollTop=0;lenis?.stop()}
dlg.addEventListener('close',()=>lenis?.start());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});$('#dX').onclick=()=>dlg.close();

/* ---------- approach ---------- */
const pcard=$('#pcard'),cap=$('#cap');let st=-1;
function show(i,first){const l=el('div','lay'+(first?'':' wipe'));l.style.backgroundImage=`url(assets/art/${STAGES[i].img}.webp)`;pcard.insertBefore(l,cap);cap.textContent=STAGES[i].cap;
  if(!first){requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add('go')));setTimeout(()=>{while(l.previousElementSibling)l.previousElementSibling.remove()},640)}}
show(0,true);st=0;
function processFrame(){const r=$('#approach').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const ref=innerHeight*(small()?.7:.5);let b=0,bd=1e9;
  stages.forEach((s,i)=>{const q=s.getBoundingClientRect(),c=small()?q.top+q.height*.65:(q.top+q.bottom)/2,d=Math.abs(c-ref);if(d<bd){bd=d;b=i}});if(b!==st){st=b;show(b)}}

/* ---------- contact band ---------- */
const band=$('#contact'),bimg=$('#contact .img'),bw=$('#contact .wash');
function bandFrame(){const r=band.getBoundingClientRect(),v=r.top<innerHeight&&r.bottom>0;bimg.style.visibility=v?'':'hidden';if(!v)return;
  bimg.style.transform=`translate3d(0,${r.top*.05}px,0)`;bw.style.opacity=.55*(1-clamp((innerHeight-r.top)/(innerHeight*.75)))}

/* ---------- loop ---------- */
let lenis=null;
if(!reduced){const s=el('script');s.src='assets/lenis.min.js';s.onload=()=>{lenis=new Lenis({lerp:.09,wheelMultiplier:1})};document.head.append(s)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||!lenis)return;const t=$(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{duration:1.6})}});
const loop=n=>{for(const f of[()=>lenis?.raf(n),()=>heroFrame(n),galleryFrame,processFrame,bandFrame])try{f()}catch(e){console.error(e)}requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
