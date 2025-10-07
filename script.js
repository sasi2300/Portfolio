const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

// Year
$('#year').textContent = new Date().getFullYear();

// Smooth scroll
$$('nav a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const id = a.getAttribute('href').slice(1);
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
  $$('nav a').forEach(x=>x.classList.remove('active'));
  a.classList.add('active');
}));

// Typing animation
const typedEl = $('#typed');
const phrases = ['Embedded Systems','IoT Projects','Web Interfaces','VLSI Design'];
let pIdx=0,ch=0,forward=true;
function typeTick(){
  const s = phrases[pIdx];
  if(forward){ch++;if(ch>s.length){forward=false;setTimeout(typeTick,800);return}}
  else{ch--;if(ch<0){forward=true;pIdx=(pIdx+1)%phrases.length;setTimeout(typeTick,300);return}}
  typedEl.textContent=s.slice(0,ch);
  setTimeout(typeTick,forward?80:40);
}
typeTick();

// Project data
const projects = [
  {title:'AES-128 Encryption Processor',desc:'Implemented AES-128 using Verilog HDL with pipelined architecture for high throughput.',tags:['VLSI','Verilog','Crypto']},
  {title:'Smart Irrigation System (IoT)',desc:'Automated irrigation using MQTT and soil sensors for efficient water usage.',tags:['IoT','MQTT','Embedded']},
  {title:'3D Tool Space Fullstack App',desc:'Developed a multi-tool workspace with apps like calculator, notepad, and translator.',tags:['HTML','CSS','JS']},
  {title:'Digital Communication Design',desc:'Designed 32-ary PSK Modulation System using LabVIEW.',tags:['LabVIEW','DSP']},
  {title:'FPGA Viterbi Decoder',desc:'Built a pipelined Viterbi decoder architecture for error correction in communication.',tags:['FPGA','Verilog']}
];
const grid = $('#projectsGrid');
projects.forEach((p,i)=>{
  const el=document.createElement('article');
  el.className='project tilt reveal';
  el.innerHTML=`
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class='tags'>${p.tags.map(t=>`<span class='chip'>${t}</span>`).join('')}</div>`;
  el.style.transitionDelay=(i*90)+'ms';
  grid.appendChild(el);
});

// Reveal on scroll
const observer=new IntersectionObserver(entries=>{
  entries.forEach(ent=>{if(ent.isIntersecting) ent.target.classList.add('visible');});
},{threshold:0.12});
$$('.reveal').forEach(n=>observer.observe(n));

// Tilt effect
function applyTilt(card,intensity=12){
  let rect;
  card.addEventListener('pointermove',e=>{
    rect=rect||card.getBoundingClientRect();
    const x=e.clientX-rect.left,y=e.clientY-rect.top,cx=rect.width/2,cy=rect.height/2;
    const dx=(x-cx)/cx,dy=(y-cy)/cy;
    const rx=(-dy*intensity).toFixed(2),ry=(dx*intensity).toFixed(2);
    card.style.transform=`perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
  });
  card.addEventListener('pointerleave',()=>{card.style.transform='none';rect=null;});
}
$$('.tilt').forEach(c=>applyTilt(c,9));

// Particle animation
(function createParticles(){
  const cvs=document.createElement('canvas');
  const ctx=cvs.getContext('2d');
  cvs.style.position='fixed';cvs.style.left=0;cvs.style.top=0;cvs.style.width='100%';cvs.style.height='100%';
  cvs.style.pointerEvents='none';cvs.style.zIndex=0;document.body.appendChild(cvs);
  let DPR=Math.max(1,window.devicePixelRatio||1);
  function resize(){
    cvs.width=innerWidth*DPR;cvs.height=innerHeight*DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  addEventListener('resize',resize,{passive:true});resize();

  const particles=[];
  function spawn(x,y){
    for(let i=0;i<6;i++)particles.push({x,y,vx:(Math.random()-0.5)*2,vy:(Math.random()-0.5)*2,life:100,sz:2+Math.random()*3});
  }
  addEventListener('pointermove',e=>spawn(e.clientX,e.clientY));

  function tick(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];
      p.x+=p.vx;p.y+=p.vy;p.vy+=0.02;p.life-=1;
      const a=Math.max(0,p.life/100);
      ctx.beginPath();ctx.arc(p.x,p.y,p.sz,0,Math.PI*2);
      ctx.fillStyle=`rgba(150,200,255,${0.08*a})`;ctx.fill();
      if(p.life<=0)particles.splice(i,1);
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

// Contact simulation
$('#sendBtn').addEventListener('click',()=>{
  const n=$('#name').value.trim(),e=$('#email').value.trim(),m=$('#msg').value.trim(),status=$('#sendStatus');
  if(!n||!e||!m){status.textContent='Please fill all fields.';return}
  status.textContent='Sending...';
  setTimeout(()=>{status.textContent='Message sent successfully! (simulation)';$('#contactForm').reset();},900);
});
