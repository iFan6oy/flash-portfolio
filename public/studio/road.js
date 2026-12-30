// BLACKLINE browser study. Camera and driving units follow the PS4 test scene.
// The renderer is standalone and never contacts a device or media service.
(() => {
const road = document.querySelector('[data-road]');
if (!road) return;
const canvas = road.querySelector('canvas'), ctx = canvas.getContext('2d');
if (!ctx) return;
const play = road.querySelector('.play'), message = road.querySelector('output');
const film=road.querySelector('video'), change=road.querySelector('.switch');
const keys = road.querySelectorAll('[data-dir]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const W=960,H=540, mid=480, horizon=232, lens=620, height=2.1, carZ=6.2;
const traffic=[[1.5,1],[2.7,-1],[4.3,0],[5.6,1],[6.9,-1],[8.1,1]];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let seed=719;
const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
const drops=Array.from({length:110},()=>[rand()*W,rand()*H,rand()]);
const flecks=Array.from({length:720},()=>[rand()*W,rand(),rand()]);
const towers=Array.from({length:52},(_,i)=>[i*21-60,18+rand()**2*96,14+rand()*26,rand()]);
let x=0,v=0,camera=0,drive=0,hand=0,t=0,run=false,frame,last,lag=0;
function distance(t) {
  const a=clamp(t,0,2), b=clamp(t-9,0,1.5);
  return 34*a+3*a*a+46*clamp(t-2,0,7)+46*b+50*b*b/3+96*Math.max(0,t-10.5);
}
function grad(y,h,...colors) {
 const g=ctx.createLinearGradient(0,y,0,h);
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
}
function rect(c,a,b,w,h){ctx.fillStyle=c;ctx.fillRect(a,b,w,h)}
function poly(c,...p){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();ctx.fillStyle=c;ctx.fill()}
function light(a,b,r,c){
 const g=ctx.createRadialGradient(a,b,0,a,b,r);
 g.addColorStop(0,c);g.addColorStop(1,'transparent');
 ctx.save();ctx.globalCompositeOperation='lighter';rect(g,a-r,b-r,2*r,2*r);ctx.restore();
}
function vehicle(cx,y,s,lean,main){
 ctx.save();ctx.translate(cx,y);ctx.scale(s,s);
 // Wet pavement reflection under the contact shadow.
 for(const side of [-1,1]){
  const a=side*67;
  poly(grad(0,104,'#ff391c90','#e4321430','#ff582000'),a-25,0,a+25,0,a+40+side*30,109,a-30+side*30,109);
 }
 ctx.fillStyle='#030609ce';ctx.beginPath();ctx.ellipse(0,-1,119,14,0,0,Math.PI*2);ctx.fill();
 ctx.rotate(lean);
 for(const side of [-1,1])rect('#030506',side*82-13,-35,26,36);
 poly('#020508',-99,-49,-76,-64,-57,-91,53,-91,76,-65,99,-49,95,-11,74,-5,-76,-5,-95,-10);
 poly(grad(-94,-51,'#648b91','#192b34','#090d11'),-95,-50,-69,-78,-56,-93,-38,-96,42,-96,58,-92,73,-72,95,-49);
 poly(grad(-90,-65,'#0e181d','#192f36'),-66,-66,-51,-89,51,-89,66,-66);
 for(let i=0;i<5;i++)rect('#65979b2a',-54-i*2,-86+i*4,108+i*4,1);
 poly('#233c42',-92,-53,-69,-65,69,-65,92,-53);
 rect('#486066',-92,-55,184,2);rect('#080d10',-98,-53,196,6);
 rect('#2e0d0e',-94,-48,188,14);rect('#ff351b',-91,-45,182,3);
 for(const k of [-1,1]){
  ctx.save();ctx.scale(k,1);
  poly('#071014',75,-65,88,-72,99,-71,97,-65,77,-62);
  rect('#f53e24',39,-46,51,10);rect('#ffe1aa',42,-45,46,2);
  for(let j=0;j<4;j++)rect('#ff987c',47+j*12,-42,6,4);
  light(65,-41,46,'rgba(255,44,12,.76)');
  rect('#334447',48,-10,23,6);rect('#050709',50,-9,19,4);
  ctx.restore();
 }
 rect('#2f3334',-91,-31,182,2);rect('#cdc8ae',-17,-28,34,12);
 if(main){ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.fillStyle='#161b1b';ctx.fillText('JM 01',0,-19)}
 ctx.restore();
}
function draw(){
 const z0=distance(t), entrance=distance(9)-z0;
 const curve=.00068*Math.sin(t*.62+.5)*clamp((entrance-50)/130,0,1);
 const px=(a,z)=>mid+lens*((a-camera)/z+curve*z),py=(y,z)=>horizon+(height-y)*lens/z;
 const sky=grad(0,245,'#020912','#0a242d','#215060','#c1785e');
 rect(sky,0,0,W,H);
 light(615-camera*6,205,180,'#ff652227');
 for(const [a,h,w,bright] of towers){
  const b=a-camera*5;
  rect(bright>.55?'#102732':'#091923',b,235-h,w,h+4);
  if(bright>.84){rect('#101f26',b+w/2,215-h,1,21);rect('#ff744e',b+w/2,215-h,2,2)}
  for(let j=0;j<h-12;j+=6)for(let k=3;k<w-3;k+=6)
    if((j*13+k*7+Math.floor(a))%17<4)rect(bright>.6?'#ffbe7980':'#9ed5dc80',b+k,240-h+j,3,2);
 }
 rect(grad(232,540,'#1c333e','#0c202b','#060e19'),0,232,W,308);
 for(const [a,h,w,bright] of towers){
   const b=a-camera*5;
   for(let y=0;y<h;y+=4){
     rect(bright>.55?'#08162155':'#070e1633',b+Math.sin(y*37+t)*2,232+y,w,4);
     if(y%12===0)rect('#ffbc703b',b+w*.42+Math.sin(y*91+t*3)*3,232+y,3+y/14,1);
   }
 }
 const stripe=(a,b,z,q,c)=>poly(c,px(a,z),py(0,z),px(b,z),py(0,z),px(b,q),py(0,q),px(a,q),py(0,q));
 const tar=grad(232,540,'#58565a','#263e46','#101d23','#050c12');
 for(let i=28;i>=0;i--){
  const near=3+i*7,far=near+7;
  stripe(-6.4,6.4,near,far,tar);
 }

 for(let i=0;i<26;i++){
  const z=3+i*7;
  for(const k of [-1,1]){
   stripe(k*5.85,k*5.95,z,z+7,'#b7ccd582');
   stripe(k*6.1,k*6.4,z,z+7,'#030d15');
   const d=z+7-z0%7;
   stripe(k*1.83,k*1.98,d,d+3.5,'#deedeeaa');
  }
 }
 for(let i=0;i<6;i++){
  const z=4+34*(i+1)-z0%34;
  if(z<4||z>entrance)continue;
  for(const k of [-1,1]){
   const a=px(k*4.6,z),b=py(0,z),w=65/z;
   poly(grad(b,b+130,'#f8b27366','#fecba022','#ffcf9900'),a-w,b,a+w,b,a+w*7+k*80,b+130,a-w*6+k*80,b+130);
  }
 }
 const tunnel=entrance<165;
 if(tunnel){
  const z=Math.max(3,entrance);
  const l=px(-6.4,z),r=px(6.4,z),top=py(6.2,z);
  rect('#07131a',l,top,r-l,py(0,z)-top);
  poly(grad(232,540,'#255354','#132e34','#081116'),mid-22,232,mid+22,232,r,py(0,z),l,py(0,z));
  if(entrance>3){rect('#06131b',l-28,top-24,r-l+56,24);rect('#07131a',l-28,top,28,py(0,z)-top);rect('#07131a',r,top,28,py(0,z)-top)}
  for(let i=18;i>=0;i--){
    const q=entrance+9*(i+Math.max(0,Math.ceil((3-entrance)/9)));
    if(q<3)continue;
    const a=px(-6.2,q),b=px(6.2,q),h=py(6.05,q),bottom=py(0,q);
    ctx.lineWidth=Math.max(.7,75/q);ctx.strokeStyle='#96ffde';ctx.shadowBlur=i<8?14:0;ctx.shadowColor='#44ffc3';
    ctx.beginPath();ctx.moveTo(a,bottom);ctx.lineTo(a,h);ctx.lineTo(b,h);ctx.lineTo(b,bottom);ctx.stroke();ctx.shadowBlur=0;
    rect('#4cffe542',a,bottom,b-a,Math.max(1,100/q));
  }
 }
 for(let i=25;i>=0;i--){
  let z=3+i*7,q=z+7;
  if(z>entrance)continue;
  for(const k of [-1,1]){
   const a=px(k*6.4,z),b=px(k*6.4,q);
   poly('#0c151b',a,py(0,z),a,py(.95,z),b,py(.95,q),b,py(0,q));
   poly('#78ddd9',a,py(.78,z),a,py(.83,z),b,py(.83,q),b,py(.78,q));
   poly('#57fede20',a,py(0,z),a-k*10,py(0,z),b-k*6,py(0,q),b,py(0,q));
  }
 }
 for(let i=6;i>=0;i--){
  const z=4+34*(i+1)-z0%34;
  if(z>entrance)continue;
  for(const k of [-1,1]){
   let b=px(k*6.2,z),a=px(k*4.6,z),h=py(6.7,z);
   rect('#0e161b',b,h,Math.max(1,63/z),py(1,z)-h);
   rect('#0e161b',b,h,a-b,75/z);
   light(a,h,1050/z,'#ff9650a6');rect('#ffe4b7',a-115/z,h,230/z,70/z);
  }
 }
 for(const [a,b,c] of flecks)rect(c>.55?'#a2e8f31b':'#01061355',a,235+((b+z0*.003)%1)**2*307,1+c*9,.85);
 let cars=[[carZ,x,true]];
 for(const [when,lane] of traffic){
  const dz=(when-t)*17,z=dz+carZ;
  if(z<=3.5||z>158)continue;
  let u=lane*3.8;
  if(Math.abs(dz)<11&&Math.abs(u-x)<2.25)u+=Math.sign(u-x||1)*(2.25-Math.abs(u-x))*clamp((11-Math.abs(dz))/7,0,1);
  cars.push([z,u,false]);
 }
 for(const [z,a,main] of cars.sort((a,b)=>b[0]-a[0]))vehicle(px(a,z),py(0,z),carZ/z,main?v*.004:0,main);
 if(!reduced.matches&&entrance>1){
  ctx.lineWidth=1;ctx.strokeStyle='#cfebfd44';ctx.beginPath();
  for(const [a,b,c] of drops){let sy=(b+t*(400+200*c))%H;ctx.moveTo(a,sy);ctx.lineTo(a+(a-mid)*.016,sy+4+c*11)}
  ctx.stroke();
 }
}
function tick(){
 t=Math.min(12,t+1/60);
 hand=drive?1.5:Math.max(0,hand-1/60);
 let lane=.35*Math.sin(t*.8);
 for(const [when,other] of traffic)if(t>when-1.1&&t<when+.25){lane=other>0?-.55:other<0?.55:-1;break}
 const target=hand?drive*9:clamp(((t>9?0:lane*3.8)-x)*2.2,-5,5);
 v+=(target-v)*.11;x+=v/60;
 if(Math.abs(x)>5){x=clamp(x,-5,5);v*=-.25}
 camera+=(x*.73-camera)*.08;
}
function stop(done=false){
 run=false;drive=0;cancelAnimationFrame(frame);
 play.textContent=done?'Drive again':'Resume';
 message.textContent=done?'Drive complete':'Paused';
}
function render(now){
 if(!run)return;
 lag+=Math.min((now-last)/1000,.15);last=now;
 while(lag>=1/60){tick();lag-=1/60}
 draw();
 if(t>=12)stop(true);else frame=requestAnimationFrame(render);
}
function start(){
 if(run)return;
 if(t>=12)x=v=camera=t=hand=0;
 run=true;play.textContent='Pause';message.textContent='Driving';
 last=performance.now();frame=requestAnimationFrame(render);
}
play.onclick=()=>run?stop():start();
for(const btn of keys){
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);start();drive=Number(btn.dataset.dir)};
 btn.onlostpointercapture=btn.onpointercancel=()=>{drive=0};
 btn.onclick=e=>{if(e.detail===0){start();v=Number(btn.dataset.dir)*12;hand=1.5}};
}
if(change) change.onclick=()=>{
  if(run)stop();
  const active=road.classList.toggle('watching');
  change.textContent=active?'Back to the drive':'Watch the 6s clip';
  if(active){film.currentTime=0;film.play().catch(()=>{});}
  else {film.pause();play.focus({preventScroll:true});}
};
let pointer=null,originY=0;
canvas.style.touchAction='pan-y';
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  pointer=e.clientX;originY=e.clientY;
  if(e.pointerType!=="touch")start();
};
canvas.onpointermove=e=>{
 if(pointer===null)return;
 const dx=e.clientX-pointer;
 if(!run){
  if(Math.abs(dx)<8 || Math.abs(dx)<Math.abs(e.clientY-originY))return;
  start();
 }
 drive=clamp(dx/40,-1,1);
};
canvas.onclick=()=>{if(!run)start()};
canvas.onlostpointercapture=canvas.onpointercancel=()=>{pointer=null;drive=0};
road.onkeydown=e=>{
 if(road.classList.contains('watching')){if(e.key==='Escape')change.click();return}
 if(e.key==='Escape'&&run){stop();play.focus({preventScroll:true});return}
 if(e.metaKey||e.ctrlKey||e.altKey)return;

 if(!['ArrowLeft','ArrowRight','a','d','A','D'].includes(e.key))return;
 e.preventDefault();start();drive=e.key==='ArrowLeft'||e.key.toLowerCase()==='a'?-1:1;
};
road.onkeyup=e=>{if(e.key.startsWith('Arrow')||['a','d'].includes(e.key.toLowerCase()))drive=0};
road.onfocusout=()=>{drive=0};
window.addEventListener('blur',()=>{if(run)stop()});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&run)stop()}).observe(road);
draw();road.classList.add('ready');
})();

// Keep examples in the document on larger screens and without scripting.
(() => {
 const small = matchMedia('(max-width:640px)');
 const examples = [['.home .sample','View the API response'],['.home .route','See the approval steps'],['.home .ai .lab','Try the job simulator']];
 for(const [selector,label] of examples){
  const example=document.querySelector(selector);
  if(!example)continue;
  const details=document.createElement('details'), summary=document.createElement('summary');
  details.className='example'; summary.textContent=label; details.append(summary);
  function adapt(){
   if(small.matches && !details.isConnected){example.replaceWith(details);details.append(example)}
   else if(!small.matches && details.isConnected)details.replaceWith(example);
  }
  adapt();small.addEventListener('change',adapt);
 }
})();
