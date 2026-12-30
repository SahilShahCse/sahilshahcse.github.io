// motion for the page. Without it (or with "reduce motion" on) the page is complete and still.
(()=>{const root=document.documentElement,done=()=>{const l=document.getElementById('load');l&&l.remove();root.classList.remove('wait')};
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches){done();return}
try{gsap.registerPlugin(ScrollTrigger);const q=(s,r=document)=>[...r.querySelectorAll(s)],phone=innerWidth<761;
// smooth wheel
const len=window.len=new Lenis({lerp:.11});len.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>len.raf(t*1e3));gsap.ticker.lagSmoothing(0);
// letters
const split=el=>{if(!el.getAttribute('aria-label')&&/^H\d$/.test(el.tagName))el.setAttribute('aria-label',el.textContent);const out=[];(function walk(n){[...n.childNodes].forEach(c=>{if(c.nodeType==3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){fr.append(' ');return}const W=document.createElement('span');W.className='w';W.setAttribute('aria-hidden','true');[...w].forEach(ch=>{const s=document.createElement('span');s.className='c';s.textContent=ch;W.append(s);out.push(s)});fr.append(W)});c.replaceWith(fr)}else if(c.nodeType==1&&c.tagName!='IMG'&&c.tagName!='BR')walk(c)})})(el);return out};
const h1=document.querySelector('.hero h1'),hc=split(h1);fit();
// first page
const intro=gsap.timeline({paused:true,defaults:{ease:'expo.out',duration:1.25}});
intro.from(hc,{yPercent:130,rotate:9,stagger:.035,transformOrigin:'0 100%'},0).fromTo('.me',{clipPath:'inset(100% 0 0 0)',scale:1.25},{clipPath:'inset(0% 0 0 0)',scale:1,duration:1.4},.35).from('.mid .li,.mid p',{y:36,autoAlpha:0,stagger:.12},.75).from('.foot>div',{y:30,autoAlpha:0,stagger:.1},.95).from('nav>*',{y:-30,autoAlpha:0},.7);
gsap.to('.me',{yPercent:phone?6:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
// loading ring
const L=document.getElementById('load');if(L&&!sessionStorage.seen){sessionStorage.seen=1;const ring=L.querySelector('.ring'),t='AI THAT DOES THE REAL WORK \u00b7 ',R=phone?92:128;[...t].forEach((ch,i)=>{const s=document.createElement('span');s.textContent=ch;s.style.transform=`translate(-50%,-50%) rotateY(${i*360/t.length}deg) translateZ(${R}px)`;ring.append(s)});const n={v:0},o=L.querySelector('b');
gsap.timeline({onComplete(){done()}}).from(ring,{scale:.2,autoAlpha:0,duration:.7,ease:'back.out(1.6)'},0).fromTo(ring,{rotateX:-24,rotateZ:-9,rotateY:20},{rotateY:-340,duration:2.3,ease:'power1.inOut'},0).to(n,{v:100,duration:1.7,ease:'power2.inOut',onUpdate(){o.textContent=Math.round(n.v)+'%'}},.1).to(ring,{scale:7,autoAlpha:0,duration:.75,ease:'power3.in'},1.75).to(o,{autoAlpha:0,duration:.3},1.7).add(()=>intro.play(),2.2).to(L,{autoAlpha:0,duration:.35},2.2)}else{done();intro.play()}
// the collage opens tile by tile
gsap.from('.tl .pic',{clipPath:'inset(100% 0 0 0)',duration:1.2,stagger:.07,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:'#work',start:'top 60%'}});gsap.from('.tl .lb',{autoAlpha:0,y:12,duration:.8,stagger:.06,delay:.5,ease:'expo.out',clearProps:'transform',scrollTrigger:{trigger:'#work',start:'top 60%'}});
// headings rise
q('.end h2').forEach(h=>{const c=split(h);if(h.classList.contains('fit'))fit();gsap.from(c,{yPercent:125,rotate:(i)=>i%2?14:-14,stagger:.045,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
// services: the names rise one after the other
gsap.from('.sv button',{yPercent:70,autoAlpha:0,duration:1.1,stagger:.06,ease:'expo.out',clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:'#do',start:'top 55%'}});gsap.from('.dp',{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:'#do',start:'top 55%'}});
// the statement rises line by line, the hero comes up behind it
q('.st1 .fit').forEach((l,i)=>{const c=split(l);gsap.from(c,{yPercent:110,rotate:8,autoAlpha:0,stagger:.022,duration:1.15,delay:i*.12,ease:'expo.out',scrollTrigger:{trigger:'.ab',start:'top 55%'}})});fit();
gsap.from('.hx',{yPercent:30,ease:'none',scrollTrigger:{trigger:'.ab',start:'top bottom',end:'top top',scrub:.6}});gsap.from('.ab p,.ab .li',{y:36,autoAlpha:0,duration:1,delay:.4,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.ab',start:'top 45%'}});
// jobs
q('.j').forEach((j,i)=>gsap.from([...j.children],{y:60,autoAlpha:0,stagger:.08,duration:1.1,delay:i*.09,ease:'expo.out',scrollTrigger:{trigger:'#jobs',start:'top 55%'}}));
gsap.from('.ask,.lk>div',{y:40,autoAlpha:0,stagger:.12,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.lk',start:'top 97%'}});
// menu words roll when touched by the mouse
q('nav div a').forEach(a=>a.addEventListener('mouseenter',()=>gsap.fromTo(a,{letterSpacing:'.16em'},{letterSpacing:'0em',duration:.7,ease:'expo.out'})));
// every part is one stop: when the wheel rests, glide on to the next one (or back)
const stops=()=>{const vh=innerHeight,m=document.documentElement.scrollHeight-vh,a=[];q('.hero,.room,.sec,.ab,.end').forEach(e=>{const t=e.getBoundingClientRect().top+scrollY,h=e.offsetHeight;a.push(t);if(h>vh*1.08)a.push(t+h-vh)});return[...new Set(a.map(x=>Math.round(Math.min(x,m))))].sort((x,y)=>x-y)};
let at=scrollY,id,gl=0,fin=0;q('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(!el)return;e.preventDefault();clearTimeout(id);const t=Math.min(Math.round(el.getBoundingClientRect().top+scrollY),document.documentElement.scrollHeight-innerHeight);gl=1;len.scrollTo(t,{duration:1.3,lock:true,easing:x=>1-Math.pow(1-x,3.2),onComplete(){gl=0;at=t;clearTimeout(id)}})}));if(phone||innerWidth>innerHeight){addEventListener('touchstart',()=>{fin=1;if(gl){gl=0;len.stop();len.start()}},{passive:true});['touchend','touchcancel'].forEach(k=>addEventListener(k,()=>{fin=0;clearTimeout(id);id=setTimeout(rest,160)},{passive:true}));const rest=()=>{if(fin)return;const y=scrollY,s=stops(),d=y-at;let t;if(Math.abs(d)<innerHeight*.06)t=s.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);else t=d>0?s.find(x=>x>=y-4):[...s].reverse().find(x=>x<=y+4);if(t==null)return;if(Math.abs(t-y)<3){at=t;return}gl=1;len.scrollTo(t,{duration:Math.min(1.15,.55+Math.abs(t-y)/innerHeight*.7),easing:x=>1-Math.pow(1-x,3.2),onComplete(){gl=0;at=t}})};addEventListener('scroll',()=>{clearTimeout(id);id=setTimeout(rest,gl?260:110)},{passive:true});addEventListener('keydown',e=>{const k={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1}[e.key];if(!k||e.target.closest('button,a'))return;e.preventDefault();const s=stops(),t=k>0?s.find(x=>x>scrollY+8):[...s].reverse().find(x=>x<scrollY-8);if(t!=null){gl=1;len.scrollTo(t,{duration:1.1,onComplete(){gl=0;at=t}})}})}
// the menu leaves while you go down and comes back when you go up or rest at the top
let py=0;ScrollTrigger.create({start:0,end:'max',onUpdate(s){const y=s.scroll();if(Math.abs(y-py)<6)return;gsap.to('nav',{yPercent:y>py&&y>90?-130:0,duration:.5,ease:'power3.out',overwrite:'auto'});py=y}});
addEventListener('load',()=>ScrollTrigger.refresh());document.fonts.ready.then(()=>{fit();ScrollTrigger.refresh()});
}catch(e){console.error(e);done();window.gsap&&gsap.set('*',{clearProps:'opacity,visibility'})}})();
