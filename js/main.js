const b=document.querySelector('.burger'),m=document.getElementById('menu');
const close=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')};
b.addEventListener('click',e=>{e.stopPropagation();const o=m.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});
m.addEventListener('click',e=>{if(e.target.closest('a'))close()});
window.addEventListener('hashchange',close);
document.addEventListener('click',e=>{if(!m.contains(e.target))close()});
addEventListener('scroll',()=>{if(m.classList.contains('open'))close()},{passive:true});
document.getElementById('y').textContent=new Date().getFullYear();
const els=document.querySelectorAll('.card,.rev>*,.about>*,.band,details,.two>*');
els.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
els.forEach(e=>io.observe(e));

/* Logo: animación cada 5 segundos */
const lg=document.querySelector('.brand img');
if(lg){const play=()=>{lg.classList.remove('pop');void lg.offsetWidth;lg.classList.add('pop')};
lg.addEventListener('animationend',()=>lg.classList.remove('pop'));
setInterval(()=>{if(!document.hidden)play()},5000);window.playLogo=play}
