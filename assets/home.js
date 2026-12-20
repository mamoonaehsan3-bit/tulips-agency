
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PG=['ai-business-automation.html','ai-social-media-automation.html','ai-content-creation.html','ai-chatbot-development.html','ai-business-dashboards.html','ai-consulting-services.html'];const S=[["⚙️","Business Automation","Automate follow-ups, scheduling, data entry and internal workflows.","Hours saved every week"],["📣","AI Marketing & Social Media","Plan, schedule and publish content on autopilot.","Consistent presence"],["🎨","AI Content Generation","Graphics, ads, product imagery and short videos.","Campaigns in minutes"],["💬","Intelligent Chatbots","24/7 assistants that answer, qualify and book.","Faster replies"],["📊","AI Business Dashboards","Leads, revenue and automations in one view.","Smarter decisions"],["🧭","AI Consulting & Integration","Find the right opportunities and wire AI into your systems.","Practical roadmap"]];
$('#sv').innerHTML=S.map((s,i)=>`<a href="${PG[i]}" class="card"><div class="ic">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><span class="tag">${s[3]} →</span></a>`).join('');
const I=[["Real Estate","Instant lead replies and automatic showing bookings."],["E-commerce","Product visuals, support bot and abandoned-cart follow-ups."],["Restaurants","Reservation chatbot and weekly social content."],["Healthcare","Privacy-aware scheduling and reminders."],["Professional Services","Intake automation and client updates."],["Beauty & Wellness","Online booking, reminders and review requests."],["Home Services","Quote requests triaged and scheduled automatically."],["Coaches & Consultants","Lead nurturing and content on autopilot."]];
$('#in').innerHTML=I.map(i=>`<a class="card" href="ai-solutions-for-small-business.html#${i[0].toLowerCase().replace(/[^a-z]+/g,'-')}"><h3>${i[0]}</h3><p style="margin:0">${i[1]}</p><span class="tag">See solutions →</span></a>`).join('');
$('#st').innerHTML=[["Discover","We understand your business, challenges, and opportunities."],["Strategize","We design a tailored AI strategy for your goals."],["Build","We develop and integrate your automation, AI tools, and systems."],["Optimize","We monitor, improve, and scale your AI ecosystem."]].map((s,i)=>`<div><em>0${i+1}</em><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('#wy').innerHTML=["Designed around your business","Practical AI, not complexity","Automation that saves time","Smarter customer experiences","Scalable technology","Personalized consulting","Human support"].map(x=>`<span>${x}</span>`).join('');
$('#cal').innerHTML=Array.from({length:28},(_,i)=>`<i class="${i%3==0||i%7==4?'h':''}"></i>`).join('');
// workflow
const N=[["📩","New inquiry"],["🧠","AI analyzes"],["✅","Lead qualified"],["🗂️","CRM updated"],["✉️","Personal reply"],["⏰","Follow-up set"],["🔔","Owner notified"]];
$('#fw').innerHTML=N.map(n=>`<div class="nd"><i>${n[0]}</i>${n[1]}</div>`).join('');
const ND=[...document.querySelectorAll('.nd')];let k=0;setInterval(()=>{ND.forEach((n,i)=>n.classList.toggle('on',i==k));k=(k+1)%ND.length},RM?9e9:900);ND[0].classList.add('on');
// chat
const A={"How much does it cost?":"Cleanings start at $—. I can share a full price list or book a free consult.","Book an appointment":"Sure! What day works best? I have openings Tuesday and Thursday afternoon.","Do you take insurance?":"Yes, we work with most major plans. Share your provider and I’ll confirm.","What are your hours?":"We’re open Monday–Saturday. Want me to reserve a time?"};
$('#qs').innerHTML=Object.keys(A).map(q=>`<button class="btn">${q}</button>`).join('');
$('#qs').onclick=e=>{if(e.target.tagName!='BUTTON')return;const q=e.target.textContent,m=$('#msgs'),add=(c,h)=>{const d=document.createElement('div');d.className='m '+c;d.innerHTML=h;m.append(d);m.scrollTop=m.scrollHeight;return d};add('u',q);const t=add('a','<span class="dots"><span></span><span></span><span></span></span>');setTimeout(()=>{t.textContent=A[q];m.scrollTop=m.scrollHeight},RM?0:1100)};
// dashboard
const D=[30,42,38,55,50,68,62,84,78,100];const p=D.map((v,i)=>`${i?'L':'M'}${i*44.4} ${110-v}`).join(' ');$('#ln').setAttribute('d',p);$('#fi').setAttribute('d',p+' L400 120 L0 120Z');
const cnt=e=>{const n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now();(function f(t){const r=Math.min((t-t0)/1400,1);e.textContent=Math.round(n*r)+s;r<1&&requestAnimationFrame(f)})(t0)};
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(cnt);io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
// card glow + magnetic
document.querySelectorAll('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
if(!RM)document.querySelectorAll('.mg').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`};b.onpointerleave=()=>b.style.transform=''});
// nav + form
$('#bg').onclick=()=>{const o=$('#lk').classList.toggle('open');$('#bg').setAttribute('aria-expanded',o)};$('#lk').onclick=e=>e.target.tagName=='A'&&$('#lk').classList.remove('open');
$('#fm').onsubmit=e=>{e.preventDefault();$('#ok').textContent='Thank you! (Design preview—form will connect to your private database in Phase 2.)';e.target.reset()};
// ---- v2 hero & motion ----
const h1=$('h1');h1.setAttribute('aria-label',h1.textContent.replace(/\s+/g,' ').trim());
{let n=0;const o=[];h1.childNodes.forEach(c=>{if(c.nodeName=='BR'){o.push('<br>');return}const g=c.nodeName=='SPAN';c.textContent.trim().split(/\s+/).forEach(w=>o.push(`<span class="wd" aria-hidden="true"><i class="${g?'g':''}" style="--i:${n++}">${w}</i></span> `))});h1.innerHTML=o.join('')}
[['#hero .eyebrow',.1],['#hero .lead',.6],['#hero .w>div>div[style]',.8]].forEach(([q,d])=>{const e=$(q);e.classList.add('hi');e.style.setProperty('--d',d+'s')});
$('#mt').innerHTML=Array(2).fill(['Business Automation','AI Marketing','Content Generation','Intelligent Chatbots','Dashboards','AI Consulting'].map(t=>`<span>${t} <b style="color:var(--v)">✦</b></span>`).join('')).join('');
document.querySelectorAll('.tile,.st>div,.ex span').forEach(e=>e.style.setProperty('--n',[...e.parentNode.children].indexOf(e)));
const pg=document.createElement('div');pg.id='pg';document.body.append(pg);
addEventListener('scroll',()=>{pg.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)})`},{passive:true});
// custom cursor
if(!RM&&matchMedia('(pointer:fine)').matches){const a=document.createElement('div'),b=document.createElement('div');a.className='cur';b.className='cur2';document.body.append(a,b);let px=0,py=0,bx=0,by=0;addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;a.style.transform=`translate(${px}px,${py}px)`;b.style.opacity=1});(function l(){bx+=(px-bx)*.16;by+=(py-by)*.16;b.style.transform=`translate(${bx}px,${by}px)`;requestAnimationFrame(l)})();document.addEventListener('pointerover',e=>b.classList.toggle('h',!!(e.target.closest&&e.target.closest('a,button,.card,input,select,textarea'))))}
// link scramble + card tilt
document.querySelectorAll('.links a:not(.btn)').forEach(a=>{const o=a.textContent;a.onpointerenter=()=>{if(RM)return;let i=0;clearInterval(a._t);a._t=setInterval(()=>{a.textContent=[...o].map((c,j)=>j<i?c:'abcdefghijklmnopqrstuvwxyz#*+'[Math.random()*29|0]).join('');if(++i>o.length){clearInterval(a._t);a.textContent=o}},38)}});
if(!RM)document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*10+'deg')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
// hero: live panels
const LB=[['Reply sent in 12s','Booked for Tue 3:30','Lead scored: Hot'],['● Running','● Syncing CRM','● Posting content'],['Follow up faster','Post goes live 9 AM','Add chatbot to site']];let li=0;
if(!RM)setInterval(()=>{li++;document.querySelectorAll('.fl b').forEach((b,i)=>b.textContent=LB[i][li%3])},2600);
// hero: spotlight, stars, tulip
const cv=$('#cv'),x=cv.getContext('2d'),hero=$('#hero'),dpr=devicePixelRatio||1;let T0=RM?-1e5:performance.now()+1900,W,H,mx=0,my=0,mcx=-999,mcy=-999,hx=-999,hy=-999,SW,SH;
const sp=document.createElement('div');sp.id='sp';hero.append(sp);
const sc2=document.createElement('canvas');sc2.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';hero.prepend(sc2);const s2=sc2.getContext('2d');
const STR=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),v:Math.random()*.0004+.00012,r:Math.random()*1.4+.4}));
function rs(){W=cv.width=cv.clientWidth*dpr;H=cv.height=cv.clientHeight*dpr;SW=sc2.width=hero.clientWidth*dpr;SH=sc2.height=hero.clientHeight*dpr}rs();addEventListener('resize',rs);
hero.onpointermove=e=>{const r=cv.getBoundingClientRect(),q=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;mcx=(e.clientX-r.left)*dpr;mcy=(e.clientY-r.top)*dpr;hx=(e.clientX-q.left)*dpr;hy=(e.clientY-q.top)*dpr;sp.style.opacity=1;sp.style.transform=`translate(${e.clientX-q.left}px,${e.clientY-q.top}px)`;if(!RM)document.querySelectorAll('.fl').forEach((f,i)=>f.style.translate=`${mx*-34*(i+1)}px ${my*-24*(i+1)}px`)};
hero.onpointerleave=()=>{mcx=mcy=hx=hy=-999;sp.style.opacity=0};
function ell(cx,cy,rx,ry,a){const t=Math.random()*6.283,r=Math.sqrt(Math.random()),u=Math.cos(t)*rx*r,v=Math.sin(t)*ry*r;return[cx+u*Math.cos(a)-v*Math.sin(a),cy+u*Math.sin(a)+v*Math.cos(a)]}
const P=[];for(let i=0;i<190;i++){const r=i%3,q=ell(r==0?0:r==1?-34:34,-70,r?36:42,r?88:96,r==0?0:r==1?-.28:.28);P.push({ox:q[0],oy:q[1],s:0,r:r,d:700+Math.random()*1000})}
for(let i=0;i<34;i++)P.push({ox:Math.sin(i*.2)*4,oy:30+i*5.5,s:1,d:i*24});
for(let i=0;i<26;i++){const sd=i%2?1:-1,t=i/26;P.push({ox:sd*(10+t*70),oy:110+30*t-160*t*(1-t),s:1,d:600+t*500})}
const E=[],adj=P.map(()=>[]);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(Math.hypot(P[i].ox-P[j].ox,P[i].oy-P[j].oy)<30){E.push([i,j]);adj[i].push(j);adj[j].push(i)}
let bl=0,blT=0,vis=true;const pl=[];
function dr(t){if(!vis&&!RM){requestAnimationFrame(dr);return}bl+=(blT-bl)*.08;const e=t-T0,sc=Math.min(W/300,H/430)*(1+bl*.12),cx=W/2,cy=H*.42-bl*H*.04;x.clearRect(0,0,W,H);
P.forEach(p=>{const k=1-Math.pow(1-Math.min(Math.max((e-p.d)/1500,0),1),3);p.b=k;let ox=p.ox,oy=p.oy;if(!p.s&&p.r){const a=(p.r==1?-1:1)*bl*.85,c=Math.cos(a),sn=Math.sin(a),dx=ox,dy=oy-40;ox=dx*c-dy*sn;oy=dx*sn+dy*c+40}let tx=ox,ty=oy;if(!p.s){tx=ox*(.15+.85*k);ty=40+(oy-40)*k}else ty=170+(p.oy-170)*k;
tx+=Math.sin(e/1400+p.ox)*2.5+mx*(p.s?4:14);ty+=Math.cos(e/1700+p.oy)*2.5+my*7;p.x=cx+tx*sc;p.y=cy+ty*sc;
const dx=p.x-mcx,dy=p.y-mcy,d=Math.hypot(dx,dy),R=120*dpr;let qx=0,qy=0;if(d<R&&d>0){const f=(1-d/R)*42*dpr;qx=dx/d*f;qy=dy/d*f}
p.qx=(p.qx||0)+(qx-(p.qx||0))*.12;p.qy=(p.qy||0)+(qy-(p.qy||0))*.12;p.x+=p.qx;p.y+=p.qy});
x.lineWidth=dpr*.7;E.forEach(([i,j])=>{const a=P[i],b=P[j],k=Math.min(a.b,b.b);if(k<.05)return;const d=Math.hypot(a.x-b.x,a.y-b.y)/sc;if(d>46)return;x.strokeStyle=`rgba(124,92,214,${(1-d/46)*.6*k})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
P.forEach((a,i)=>{const nr=Math.max(0,1-Math.hypot(a.x-mcx,a.y-mcy)/(150*dpr)),c=a.oy<-30?'#c4b5fd':'#22d3ee';x.globalAlpha=a.b;x.fillStyle=nr>.15?'#5b3fc0':c;x.shadowColor=c;x.shadowBlur=10+nr*22;x.beginPath();x.arc(a.x,a.y,dpr*(1+(i%5==0)+nr*2.2),0,6.283);x.fill()});x.globalAlpha=1;x.shadowBlur=0;if(bl>.02){const gr=x.createRadialGradient(cx,cy-30*sc,0,cx,cy-30*sc,110*sc*bl);gr.addColorStop(0,`rgba(255,255,255,${bl*.55})`);gr.addColorStop(.25,`rgba(124,92,214,${bl*.45})`);gr.addColorStop(1,'rgba(139,92,246,0)');x.globalCompositeOperation='source-over';x.fillStyle=gr;x.beginPath();x.arc(cx,cy-30*sc,110*sc*bl,0,6.283);x.fill();x.globalCompositeOperation='source-over'}
if(!RM){if(e>2400&&pl.length<18&&Math.random()<.3){const i=Math.random()*190|0;if(adj[i].length)pl.push({a:i,b:adj[i][Math.random()*adj[i].length|0],t:0,h:0})}
for(let n=pl.length-1;n>=0;n--){const q=pl[n];q.t+=.06;if(q.t>=1){const nx=adj[q.b][Math.random()*adj[q.b].length|0];if(++q.h>14){pl.splice(n,1);continue}q.a=q.b;q.b=nx;q.t=0}const A=P[q.a],B=P[q.b];x.fillStyle='#5b3fc0';x.shadowColor='#2a8fb0';x.shadowBlur=20;x.beginPath();x.arc(A.x+(B.x-A.x)*q.t,A.y+(B.y-A.y)*q.t,dpr*2.6,0,6.283);x.fill();x.shadowBlur=0}}
for(let r=0;r<2;r++)for(let k=0;k<36;k++){const an=e/(r?-2600:2200)+k*.1745,ox=Math.cos(an),oy=Math.sin(an);x.globalAlpha=(.25+.4*(oy+1)/2)*Math.min(Math.max(e,0)/2600,1);x.fillStyle=r?'#2a8fb0':'#8b6be0';x.beginPath();x.arc(cx+ox*(r?145:120)*sc,cy+(70-r*22)*sc+oy*(r?30:44)*sc+ox*(r?18:-18)*sc,dpr*(1+oy*.5),0,6.283);x.fill()}x.globalAlpha=1;
s2.clearRect(0,0,SW,SH);STR.forEach(s=>{s.y-=s.v;if(s.y<0)s.y=1;const X=s.x*SW,Y=s.y*SH,d=Math.hypot(X-hx,Y-hy);s2.fillStyle='rgba(124,92,214,.45)';s2.beginPath();s2.arc(X,Y,s.r*dpr,0,6.283);s2.fill();if(d<170*dpr){s2.strokeStyle=`rgba(42,143,176,${(1-d/(170*dpr))*.7})`;s2.lineWidth=dpr*.7;s2.beginPath();s2.moveTo(X,Y);s2.lineTo(hx,hy);s2.stroke()}});
RM||requestAnimationFrame(dr)}
requestAnimationFrame(dr);

// ---- v3: scroll bloom + intro ----
{const lc=$('#hero .w>div'),rc=cv.parentNode,hint=document.createElement('div');hint.className='sc';hint.setAttribute('aria-hidden','true');hint.innerHTML='<span>Scroll to bloom</span><i></i>';hero.append(hint);
new IntersectionObserver(([en])=>vis=en.isIntersecting).observe(hero);
const onS=()=>{const y=scrollY,h=innerHeight;if(RM)return;blT=Math.min(y/(h*.85),1);lc.style.transform=`translateY(${y*.22}px)`;lc.style.opacity=Math.max(1-y/(h*.6),0);rc.style.transform=`translateY(${y*.1}px)`;hint.style.opacity=Math.max(1-y/160,0)};
addEventListener('scroll',onS,{passive:true});onS()}
// intro
{const it=$('#intro'),bar=$('#ibar'),pc=$('#ipct');let done=false;
const end=()=>{if(done)return;done=true;it.classList.add('out');document.body.classList.remove('ld');T0=performance.now();setTimeout(()=>it.remove(),1200)};
if(RM||document.documentElement.classList.contains('ni')){it.remove();document.body.classList.remove('ld');T0=performance.now()}else{try{sessionStorage.tl=1}catch(e){}const t0=performance.now();(function f(t){const r=Math.min((t-t0)/1700,1),v=1-Math.pow(1-r,2);bar.style.width=v*100+'%';pc.textContent=Math.round(v*100)+'%';if(r<1&&!done)requestAnimationFrame(f);else end()})(t0);it.onclick=end;setTimeout(end,3500)}}

// cursor light
if(!RM&&matchMedia('(pointer:fine)').matches){const L=document.createElement('div');L.id='cl';L.innerHTML='<i class="o"></i><i class="m"></i><i class="c"></i>';document.body.append(L);const os=[...L.children];let tx=innerWidth/2,ty=innerHeight/2,lx=tx,ly=ty,sp=0,seen=false;
addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;if(!seen){seen=true;lx=tx;ly=ty;L.style.opacity=1}});
document.addEventListener('pointerleave',()=>L.style.opacity=0);document.addEventListener('pointerenter',()=>{if(seen)L.style.opacity=1});
(function f(){lx+=(tx-lx)*.2;ly+=(ty-ly)*.2;const v=Math.hypot(tx-lx,ty-ly);sp+=(Math.min(v/40,1)-sp)*.1;L.style.transform=`translate(${lx}px,${ly}px)`;os[0].style.setProperty('--s',1+sp*.15);os[1].style.setProperty('--s',1+sp*.2);os[2].style.setProperty('--s',1+sp*.3);requestAnimationFrame(f)})()}
