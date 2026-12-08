{
const root=document.documentElement,nav=document.getElementById('nav'),links=document.getElementById('links'),burger=document.getElementById('burger');
const T={ar:document.body.dataset.tar,en:document.body.dataset.ten};
const setLang=l=>{root.lang=l;root.dir=l==='ar'?'rtl':'ltr';document.title=T[l];try{localStorage.setItem('sas-lang',l)}catch(e){}};
let saved=null;try{saved=localStorage.getItem('sas-lang')}catch(e){}
setLang(saved==='en'?'en':'ar');
document.getElementById('lang').addEventListener('click',()=>setLang(root.lang==='ar'?'en':'ar'));
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const onNav=()=>nav.classList.toggle('solid',window.scrollY>40);onNav();
const hl=document.querySelector('.hl');
if(hl)hl.querySelectorAll('span').forEach(sp=>{const words=sp.textContent.trim().split(/\s+/);sp.textContent='';words.forEach((w,i)=>{const o=document.createElement('span');o.className='w';const t=document.createElement('i');t.textContent=w;t.style.animationDelay=(.35+i*.09)+'s';o.appendChild(t);sp.appendChild(o);sp.appendChild(document.createTextNode(' '))})});
document.querySelectorAll('.duo,.list,.prods,.three,.vals,.big3,.bento').forEach(g=>[...g.children].forEach((c,i)=>{c.style.transitionDelay=(i*.12)+'s'}));
const els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});els.forEach(el=>io.observe(el))}else els.forEach(el=>el.classList.add('in'));
const prog=document.getElementById('prog'),pars=[...document.querySelectorAll('.par')];
const reduce=false;
let ticking=false;
const frame=()=>{ticking=false;onNav();const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
if(!reduce)pars.forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform='translateY('+(p*-60)+'px) scale(1.12)'})};
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});frame();

const ty=document.querySelector('.type');
if(ty&&!reduce){const full=ty.dataset.text;ty.textContent='';let i=0;setTimeout(function step(){ty.textContent=full.slice(0,++i);if(i<full.length)setTimeout(step,45)},500)}
const cnt=[...document.querySelectorAll('[data-count]')];
const runCount=el=>{const end=+el.dataset.count,start=end>100?end-26:0,t0=performance.now(),d=1600;const f=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=Math.round(start+(end-start)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
if(!reduce)setTimeout(()=>cnt.forEach(runCount),1300);
const vid=document.querySelector('video.bg');if(vid&&reduce){vid.removeAttribute('autoplay');vid.pause()}
const spot=document.getElementById('spot');
if(spot&&!reduce&&matchMedia('(pointer:fine)').matches){window.addEventListener('pointermove',e=>{spot.classList.add('on');spot.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});document.addEventListener('pointerleave',()=>spot.classList.remove('on'))}
document.querySelectorAll('canvas.radar').forEach(cv=>{const ctx=cv.getContext('2d');let a=0,run=false;
const size=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=r.width*dpr;cv.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
const ro=new ResizeObserver(size);ro.observe(cv);size();
const blips=[[.35,.8],[.62,2.4],[.8,4.1],[.5,5.3]];
const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight,cx=w/2,cy=h/2,R=Math.min(w,h)/2-4;ctx.clearRect(0,0,w,h);
ctx.strokeStyle='rgba(201,165,92,.35)';ctx.lineWidth=1;for(let k=1;k<=4;k++){ctx.beginPath();ctx.arc(cx,cy,R*k/4,0,Math.PI*2);ctx.stroke()}
ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
const g=ctx.createConicGradient?ctx.createConicGradient(a-0.9,cx,cy):null;
if(g){g.addColorStop(0,'rgba(201,165,92,0)');g.addColorStop(.14,'rgba(201,165,92,.35)');g.addColorStop(.1401,'rgba(201,165,92,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill()}
ctx.strokeStyle='rgba(227,199,132,.9)';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);ctx.stroke();
blips.forEach(([r,ang])=>{let d=((a-ang)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);const al=Math.max(0,1-d/3);if(al>0){ctx.fillStyle='rgba(143,180,218,'+al+')';ctx.beginPath();ctx.arc(cx+Math.cos(ang)*R*r,cy+Math.sin(ang)*R*r,3.5,0,Math.PI*2);ctx.fill()}});
a=(a+0.018)%(Math.PI*2);if(run)requestAnimationFrame(draw)};
if(reduce){draw();return}
const vio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!run){run=true;requestAnimationFrame(draw)}else if(!en.isIntersecting)run=false}));vio.observe(cv)});

const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg');
document.querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{lbimg.src=t.dataset.src;lbimg.alt=t.querySelector('.cap').innerText.trim();if(lb.showModal)lb.showModal()}));
document.getElementById('lbx').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

document.querySelectorAll('canvas.sonar').forEach(cv=>{
const ctx=cv.getContext('2d'),host=cv.parentElement.parentElement;let W=0,H=0,run=false,a=0,last=performance.now(),F=1,CY=0;
const P=27*Math.PI/180,cp=Math.cos(P),sp=Math.sin(P),DIST=3.1;
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);F=Math.min(W*.4,H*.7)*DIST/1.15;CY=H*.5};
new ResizeObserver(size).observe(cv);size();
const pr=(x,y,z)=>{const y2=y*cp-z*sp,z2=y*sp+z*cp+DIST;return[W/2+F*x/z2,CY-F*y2/z2,z2]};
const ring=(r,y,st,lw)=>{ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.beginPath();for(let k=0;k<=96;k++){const t=k/96*Math.PI*2,q=pr(Math.cos(t)*r,y,Math.sin(t)*r);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke()};
const G='155,225,93',RED='255,77,61',GOLD='217,185,105';
const mk=(h,i)=>({h,id:(h?'HST-':'FRD-')+String(i+1).padStart(2,'0'),r:.5+Math.random()*.5,ang:Math.random()*Math.PI*2,v:h?.03+Math.random()*.03:0,drift:(Math.random()-.5)*.1,seen:-9,trail:[]});
const tg=[mk(1,0),mk(1,1),mk(1,2),mk(0,0),mk(0,1),mk(0,2),mk(0,3)];
const draw=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const time=now/1000;ctx.clearRect(0,0,W,H);
const TH=.12;
/* base: side wall */
ctx.beginPath();for(let k=0;k<=96;k++){const t=k/96*Math.PI,q=pr(Math.cos(t)*1.08,0,Math.sin(t)*1.08);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}
for(let k=96;k>=0;k--){const t=k/96*Math.PI,q=pr(Math.cos(t)*1.08,-TH,Math.sin(t)*1.08);ctx.lineTo(q[0],q[1])}
const sg=ctx.createLinearGradient(0,CY,0,CY+F*.7/DIST);sg.addColorStop(0,'#3d4520');sg.addColorStop(1,'#12160a');ctx.fillStyle=sg;ctx.fill();
/* base: top face */
ctx.beginPath();for(let k=0;k<=96;k++){const t=k/96*Math.PI*2,q=pr(Math.cos(t)*1.08,0,Math.sin(t)*1.08);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}
const c0=pr(0,0,0);const tf=ctx.createRadialGradient(c0[0],c0[1],0,c0[0],c0[1],F/DIST*1.1);tf.addColorStop(0,'rgba(48,70,22,.95)');tf.addColorStop(1,'rgba(14,22,8,.95)');ctx.fillStyle=tf;ctx.fill();
ring(1.08,0,'rgba('+GOLD+',.75)',2);ring(1.08,-TH,'rgba('+GOLD+',.35)',1);
for(let k=1;k<=4;k++)ring(k/4,0,'rgba('+G+','+(k===4?.5:.22)+')',1);
ctx.strokeStyle='rgba('+G+',.2)';ctx.lineWidth=1;ctx.beginPath();let q1=pr(-1,0,0),q2=pr(1,0,0);ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);q1=pr(0,0,-1);q2=pr(0,0,1);ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();
ctx.font='600 11px "JetBrains Mono",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
for(let d=0;d<360;d+=10){const t=(d-90)*Math.PI/180,o=pr(Math.cos(t)*1.0,0,Math.sin(t)*1.0),i2=pr(Math.cos(t)*(d%30?.97:.93),0,Math.sin(t)*(d%30?.97:.93));ctx.strokeStyle='rgba('+G+',.55)';ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.lineTo(i2[0],i2[1]);ctx.stroke();
if(d%30===0){const l=pr(Math.cos(t)*1.18,0,Math.sin(t)*1.18);ctx.fillStyle='rgba('+GOLD+','+(.45+.5*(l[2]<DIST?1:.6))+')';ctx.fillText(String(d).padStart(3,'0'),l[0],l[1])}}
/* sweep sector */
a=(a+dt*1.1)%(Math.PI*2);
for(let k=0;k<30;k++){const s0=a-k*.022,s1=s0-.022;ctx.fillStyle='rgba('+G+','+(.32*(1-k/30))+')';ctx.beginPath();const o=pr(0,0,0);ctx.moveTo(o[0],o[1]);for(let m=0;m<=4;m++){const t=s0+(s1-s0)*m/4,q=pr(Math.cos(t),0,Math.sin(t));ctx.lineTo(q[0],q[1])}ctx.closePath();ctx.fill()}
let qa=pr(Math.cos(a),0,Math.sin(a));ctx.strokeStyle='rgba('+G+',1)';ctx.lineWidth=2;ctx.shadowColor='rgba('+G+',1)';ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(c0[0],c0[1]);ctx.lineTo(qa[0],qa[1]);ctx.stroke();ctx.shadowBlur=0;
/* contacts as 3D beacons */
let hostile=0;const items=[];
tg.forEach((t,i)=>{if(t.h){t.r-=t.v*dt;t.ang+=t.drift*dt;if(t.r<.1)Object.assign(t,mk(1,i))}else t.ang+=.03*dt;
const diff=((a-t.ang)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);if(diff<.07){t.seen=time;t.trail.push([t.r,t.ang]);if(t.trail.length>6)t.trail.shift()}
const al=Math.max(0,1-(time-t.seen)/5.4);if(al<=0)return;if(t.h)hostile++;const z=Math.sin(t.ang)*t.r;items.push({t,al,z})});
items.sort((p,q)=>q.z-p.z).forEach(({t,al})=>{const x=Math.cos(t.ang)*t.r,z=Math.sin(t.ang)*t.r,c=t.h?RED:G,hgt=t.h?.42:.16;
t.trail.forEach((p,k)=>{const q=pr(Math.cos(p[1])*p[0],0,Math.sin(p[1])*p[0]);ctx.fillStyle='rgba('+c+','+(al*.2*(k+1)/t.trail.length)+')';ctx.beginPath();ctx.arc(q[0],q[1],2,0,7);ctx.fill()});
const b=pr(x,0,z),top=pr(x,hgt,z);
ctx.fillStyle='rgba('+c+','+(al*.35)+')';ctx.beginPath();ctx.ellipse(b[0],b[1],10,10*sp,0,0,7);ctx.fill();
const lg=ctx.createLinearGradient(b[0],b[1],top[0],top[1]);lg.addColorStop(0,'rgba('+c+','+al+')');lg.addColorStop(1,'rgba('+c+',0)');ctx.strokeStyle=lg;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(top[0],top[1]);ctx.stroke();
ctx.shadowColor='rgba('+c+',1)';ctx.shadowBlur=16*al;ctx.fillStyle='rgba('+c+','+al+')';
if(t.h){const m=pr(x,hgt*.85,z);ctx.beginPath();ctx.moveTo(m[0],m[1]-7);ctx.lineTo(m[0]+6,m[1]);ctx.lineTo(m[0],m[1]+7);ctx.lineTo(m[0]-6,m[1]);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
ctx.setLineDash([3,4]);ctx.strokeStyle='rgba('+RED+','+(al*.45)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(c0[0],c0[1]);ctx.stroke();ctx.setLineDash([]);
ctx.textAlign='left';ctx.fillStyle='rgba('+RED+','+al+')';ctx.fillText(t.id+'  '+(t.r*12).toFixed(1)+' KM',m[0]+12,m[1]-4);ctx.textAlign='center'}
else{ctx.beginPath();ctx.arc(top[0],top[1],3.5,0,7);ctx.fill();ctx.shadowBlur=0}});
/* center pulse */
const p=(time%2)/2;ctx.strokeStyle='rgba('+G+','+(.6*(1-p))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(c0[0],c0[1],(.04+p*.25)*F/DIST,(.04+p*.25)*F/DIST*sp,0,0,7);ctx.stroke();
ctx.fillStyle='rgba('+G+',1)';ctx.beginPath();ctx.arc(c0[0],c0[1],3,0,7);ctx.fill();
ctx.textAlign='left';ctx.fillStyle='rgba('+G+',.9)';ctx.fillText('SONAR ACTIVE · 360°',12,16);ctx.fillStyle=hostile?'rgba('+RED+',.95)':'rgba('+G+',.7)';ctx.fillText('HOSTILE CONTACTS: '+hostile,12,32);ctx.textAlign='center';
if(run)requestAnimationFrame(draw)};
if(reduce){draw(performance.now());return}
new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!run){run=true;last=performance.now();requestAnimationFrame(draw)}else if(!en.isIntersecting)run=false})).observe(host);
});
document.querySelectorAll('.totop').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})}));
const form=document.getElementById('form'),note=document.getElementById('note');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('f-name').value.trim(),o=document.getElementById('f-org').value.trim(),m=document.getElementById('f-msg').value.trim();const ar=root.lang==='ar';
if(!n||!m){note.textContent=ar?'يرجى كتابة الاسم والرسالة.':'Please enter your name and message.';return}
location.href='mailto:info@sassystems.sa?subject='+encodeURIComponent((ar?'استفسار من ':'Inquiry from ')+n)+'&body='+encodeURIComponent(m+'\n\n'+n+(o?' — '+o:''));
note.textContent=ar?'سيُفتح برنامج البريد لديك لإرسال الرسالة إلى info@sassystems.sa':'Your email app will open to send the message to info@sassystems.sa'});
}
