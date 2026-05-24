 // Custom cursor
const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx-5+'px';cur.style.top=my-5+'px'});
(function anim(){rx+=(mx-rx-17)*.13;ry+=(my-ry-17)*.13;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(anim)})();
document.querySelectorAll('button,.nav-item,.act-item,.d-leg,.kpi,.bc-b').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.transform='scale(2.4)';cur.style.background='var(--violet)'});
  el.addEventListener('mouseleave',()=>{cur.style.transform='scale(1)';cur.style.background='var(--rose)'});
});

// Date
document.getElementById('liveDate').textContent=new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});

// KPI counter
function count(el,target,pre='',suf='',dec=0){
  let v=0,inc=target/80;
  const t=setInterval(()=>{v=Math.min(v+inc,target);el.textContent=pre+(dec?v.toFixed(dec):Math.floor(v).toLocaleString())+suf;if(v>=target)clearInterval(t)},14);
}
count(document.getElementById('kv1'),84520,'$');
count(document.getElementById('kv2'),12847);
count(document.getElementById('kv3'),3.8,'','%',1);
count(document.getElementById('kv4'),1293);

// Bar chart
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul'];
const cur2=[62,80,55,95,70,88,72],prev2=[50,65,48,75,60,72,58];
const maxV=Math.max(...cur2,...prev2);
const tip=document.getElementById('tip'),bc=document.getElementById('barchart');
months.forEach((m,i)=>{
  const hA=(cur2[i]/maxV)*140,hB=(prev2[i]/maxV)*140;
  const g=document.createElement('div');g.className='bc-grp';
  g.innerHTML=`<div class="bc-bars"><div class="bc-b bc-main" style="height:${hA}px" data-v="$${cur2[i]}k Current"></div><div class="bc-b bc-prev" style="height:${hB}px" data-v="$${prev2[i]}k Previous"></div></div><div class="bc-lbl">${m}</div>`;
  bc.appendChild(g);
});
document.querySelectorAll('.bc-b').forEach(b=>{
  b.addEventListener('mousemove',e=>{tip.style.opacity=1;tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY-32+'px';tip.textContent=b.dataset.v});
  b.addEventListener('mouseleave',()=>tip.style.opacity=0);
});

// Donut
const sources=[{label:'Organic Search',pct:68,color:'#ff6b9d'},{label:'Social Media',pct:17,color:'#c77dff'},{label:'Direct',pct:9,color:'#06d6a0'},{label:'Referral',pct:6,color:'#ffd166'}];
const R=50,CX=65,CY=65,C=2*Math.PI*R;let off=0;
const dg=document.getElementById('donutG');
sources.forEach(s=>{
  const dash=(s.pct/100)*C;
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',CX);c.setAttribute('cy',CY);c.setAttribute('r',R);c.setAttribute('fill','none');
  c.setAttribute('stroke',s.color);c.setAttribute('stroke-width','16');
  c.setAttribute('stroke-dasharray',`${dash} ${C-dash}`);c.setAttribute('stroke-dashoffset',-off);
  c.setAttribute('transform',`rotate(-90 ${CX} ${CY})`);c.setAttribute('stroke-linecap','round');
  dg.appendChild(c);off+=dash;
});
const dl=document.getElementById('donutLeg');
sources.forEach(s=>{dl.innerHTML+=`<div class="d-leg"><div class="d-sq" style="background:${s.color}"></div><span>${s.label}</span><span class="d-pct" style="color:${s.color}">${s.pct}%</span></div>`});

// Progress
const projects=[
  {name:'Website Redesign',val:78,g:'linear-gradient(90deg,#ff6b9d,#c77dff)'},
  {name:'Mobile App v2',val:54,g:'linear-gradient(90deg,#c77dff,#7b5ea7)'},
  {name:'API Integration',val:91,g:'linear-gradient(90deg,#06d6a0,#00b4d8)'},
  {name:'Marketing',val:35,g:'linear-gradient(90deg,#ffd166,#ff9f1c)'},
  {name:'Data Migration',val:67,g:'linear-gradient(90deg,#ff6b9d,#ffd166)'},
];
const pl=document.getElementById('progList');
projects.forEach(p=>{
  const d=document.createElement('div');
  d.innerHTML=`<div class="prog-top"><span class="prog-n">${p.name}</span><span class="prog-p" style="color:var(--rose)">${p.val}%</span></div><div class="prog-track"><div class="prog-fill" style="background:${p.g}" data-w="${p.val}"></div></div>`;
  pl.appendChild(d);
});
setTimeout(()=>document.querySelectorAll('.prog-fill').forEach(f=>f.style.width=f.dataset.w+'%'),400);

// Nav
document.querySelectorAll('.nav-item').forEach(n=>n.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));n.classList.add('active')}));