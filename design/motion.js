// Native scrolling, bounded canvas work and cancellable Web Animations.
const motionDisabled = () => paused || reducedMotion.matches;
const runningEffects = new Set();
function animateElement(element, frames, options={}) {
  if(motionDisabled()) return;
  const animation=element.animate(frames,{duration:850,easing:'cubic-bezier(.2,.7,.2,1)',...options});
  runningEffects.add(animation);
  animation.finished.catch(()=>{}).finally(()=>runningEffects.delete(animation));
}
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.prepend(progress);
const revealTargets=document.querySelectorAll('.section-heading > *, .capability, .approach > .eyebrow, .approach-heading > *, .steps article, .about > *, .faq > *, .contact > *, .footer-top');
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    animateElement(target,[{opacity:.15,transform:'translateY(55px)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0px)'}],{duration:950,delay:Number(target.dataset.revealDelay||0)});
    revealObserver.unobserve(target);
  });
},{threshold:.12});
revealTargets.forEach((element,index)=>{element.dataset.revealDelay=String((index%3)*70);revealObserver.observe(element);});
document.querySelectorAll('.hero-copy h1,.hero-copy p,.hero-copy .button,.hero-art,.hero-top').forEach((element,index)=>animateElement(element,[{opacity:0,transform:'translateY(35px)',filter:'blur(8px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0px)'}],{duration:1300,delay:index*130}));
const sections=[...document.querySelectorAll('.section')];
const stepItems=[...document.querySelectorAll('.steps article')];
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
let scrollFrame=0;
function renderScroll(){
  scrollFrame=0;
  const height=innerHeight;
  const max=document.documentElement.scrollHeight-height;
  document.documentElement.style.setProperty('--page-progress',String(max>0?scrollY/max:0));
  document.querySelector('.header').classList.toggle('scrolled',scrollY>30);
  if(motionDisabled())return;
  const heroRect=hero.getBoundingClientRect();
  hero.style.setProperty('--hero-shift',`${innerWidth>700?clamp(-heroRect.top,-100,800)*.14:0}px`);
  sections.forEach(section=>{
    const rect=section.getBoundingClientRect();
    if(rect.bottom<0||rect.top>height)return;
    const entering=clamp((height-rect.top)/(height*.7));
    section.style.setProperty('--section-enter',String(entering));
    section.style.setProperty('--section-glow',String(entering));
    if(section.classList.contains('approach')){
      section.style.setProperty('--section-inset',`${(1-entering)*(innerWidth>700?45:12)}px`);
      section.style.setProperty('--section-radius',`${(1-entering)*38}px`);
    }
  });
  stepItems.forEach((item,index)=>item.style.setProperty('--step-progress',String(clamp((height-item.getBoundingClientRect().top)/(height*.55)-index*.08))));
}
function queueScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(renderScroll);}
addEventListener('scroll',queueScroll,{passive:true});addEventListener('resize',queueScroll,{passive:true});queueScroll();
// Opening and closing both animate; rapid toggles resolve to the latest intent.
document.querySelectorAll('.service-list details,.faq-list details').forEach(details=>{
  const summary=details.querySelector('summary');let effect=null;let desiredOpen=details.open;
  summary.addEventListener('click',event=>{
    if(motionDisabled())return;
    event.preventDefault();desiredOpen=!desiredOpen;
    const start=details.getBoundingClientRect().height;
    if(effect){effect.onfinish=null;effect.cancel();}
    details.style.height='';details.open=true;
    const end=desiredOpen?details.getBoundingClientRect().height:summary.getBoundingClientRect().height;
    effect=details.animate([{height:`${start}px`},{height:`${end}px`}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
    runningEffects.add(effect);
    const current=effect;
    const settle=()=>{details.open=desiredOpen;runningEffects.delete(current);if(effect===current)effect=null;};
    effect.onfinish=settle;effect.oncancel=settle;
  });
  details.addEventListener('toggle',()=>{if(!effect)desiredOpen=details.open;});
});
const canvas=document.createElement('canvas');canvas.className='hero-particles';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
const ctx=canvas.getContext('2d');let particles=[];let canvasFrame=0;let heroVisible=true;let lastTime=0;let canvasWidth=0;let canvasHeight=0;
function sizeCanvas(){const r=hero.getBoundingClientRect();const dpr=Math.min(devicePixelRatio||1,1.5);canvasWidth=r.width;canvasHeight=r.height;canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:innerWidth<701?24:55},()=>({x:Math.random()*r.width,y:Math.random()*r.height,r:Math.random()*1.4+.5,s:Math.random()*8+5}));}
function drawParticles(time){canvasFrame=0;if(!ctx||motionDisabled()||!heroVisible||document.hidden){lastTime=0;return;}const delta=lastTime?Math.min((time-lastTime)/1000,.05):0;lastTime=time;ctx.clearRect(0,0,canvasWidth,canvasHeight);particles.forEach(p=>{p.y-=p.s*delta;if(p.y<0)p.y=canvasHeight;ctx.fillStyle='#42efb66b';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});for(let a=0;a<particles.length;a++){for(let b=a+1;b<particles.length;b++){const p=particles[a],q=particles[b],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){ctx.strokeStyle=`rgba(21,238,177,${(1-d/115)*.12})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}}canvasFrame=requestAnimationFrame(drawParticles);}
function syncMotion(){if(motionDisabled()){runningEffects.forEach(animation=>animation.cancel());if(canvasFrame)cancelAnimationFrame(canvasFrame);canvasFrame=0;lastTime=0;}else if(!canvasFrame&&heroVisible&&!document.hidden){canvasFrame=requestAnimationFrame(drawParticles);}queueScroll();}
new ResizeObserver(sizeCanvas).observe(hero);
new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncMotion();}).observe(hero);
motion.addEventListener('click',syncMotion);reducedMotion.addEventListener('change',syncMotion);document.addEventListener('visibilitychange',syncMotion);sizeCanvas();syncMotion();
