// Animated star field background
const canvas=document.getElementById('stars');const ctx=canvas.getContext('2d');let stars=[];function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(150,Math.floor(innerWidth/6))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.2+.25,a:Math.random()*.65+.15,tw:Math.random()*.012+.003}));}function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);stars.forEach(s=>{s.a+=s.tw;if(s.a>.8||s.a<.15)s.tw*=-1;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(238,204,241,${s.a})`;ctx.fill();});requestAnimationFrame(draw)}window.addEventListener('resize',resize);resize();draw();
// Cursor glow effect (desktop only)
const glow=document.querySelector('.pointer-glow');window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';}});
// Mobile nav toggling
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
// Section reveal animations, with graceful fallback
const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');obs.unobserve(entry.target);}}),{threshold:.12});reveals.forEach(el=>obs.observe(el));}else reveals.forEach(el=>el.classList.add('show'));
// Rotating hero phrase
const phrases=['digital experiences','web interfaces','creative solutions','my coding skills'];const typed=document.getElementById('typed');let phrase=0;setInterval(()=>{phrase=(phrase+1)%phrases.length;typed.textContent=phrases[phrase]},2600);
// Contact form builds an email draft in the user's mail app
const form=document.getElementById('contact-form');form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent('Portfolio Contact from '+data.get('name'));const body=encodeURIComponent(`Name: ${data.get('name')}
Email: ${data.get('email')}

${data.get('message')}`);window.location.href=`mailto:subhashreeramesh2k@gmail.com?subject=${subject}&body=${body}`;});
document.getElementById('year').textContent=new Date().getFullYear();
