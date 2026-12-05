import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {FRAME_COUNT,fr,P} from './config';gsap.registerPlugin(ScrollTrigger);
export default function Walkthrough(){
 const root=useRef(),cv=useRef(),caps=useRef([]),bar=useRef();
 const [pct,setPct]=useState(0),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{
  const imgs=new Array(FRAME_COUNT).fill(null),ctx=cv.current.getContext('2d');
  let cur=0,drawn=-1,raf,dead=false,loaded=0,errs=0,w=0,h=0;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const nearest=i=>{for(let d=0;d<FRAME_COUNT;d++){if(imgs[i-d])return imgs[i-d];if(imgs[i+d])return imgs[i+d];}return null};
  const draw=()=>{raf=requestAnimationFrame(draw);if(drawn===cur)return;const im=nearest(cur);if(!im)return;drawn=cur;
   const s=Math.max(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*s,dh=im.naturalHeight*s;
   ctx.drawImage(im,(w-dw)/2,(h-dh)/2,dw,dh)};
  const size=()=>{const r=Math.min(devicePixelRatio||1,1.5);w=cv.current.clientWidth*r;h=cv.current.clientHeight*r;cv.current.width=w;cv.current.height=h;drawn=-1};
  const load=i=>new Promise(res=>{if(imgs[i]||dead)return res();const im=new Image();im.decoding='async';
   im.onload=()=>{imgs[i]=im;loaded++;setPct(Math.round(loaded/FRAME_COUNT*100));res()};
   im.onerror=()=>{errs++;res()};im.src=fr(i+1)});
  // strategy: keyframes (every 10th) first -> instant coarse scrubbing; then fill remaining in batches
  const order=[...Array(FRAME_COUNT).keys()];const key=order.filter(i=>i%10===0||i===FRAME_COUNT-1),rest=order.filter(i=>!(i%10===0||i===FRAME_COUNT-1));
  (async()=>{
   for(let k=0;k<key.length;k+=6)await Promise.all(key.slice(k,k+6).map(load));
   if(dead)return;if(!imgs.some(Boolean)){setFailed(true);return}
   size();setReady(true);ScrollTrigger.refresh();
   for(let k=0;k<rest.length&&!dead;k+=8)await Promise.all(rest.slice(k,k+8).map(load));
  })();
  size();addEventListener('resize',size);raf=requestAnimationFrame(draw);
  const mm=gsap.matchMedia();
  const gc=gsap.context(()=>{
   const end=innerWidth<768?'+=450%':'+=650%';
   ScrollTrigger.create({trigger:root.current,start:'top top',end,pin:true,scrub:reduce?true:0.6,anticipatePin:1,
    onUpdate:s=>{const p=s.progress;cur=Math.min(FRAME_COUNT-1,Math.round(p*(FRAME_COUNT-1)));
     bar.current.style.transform=`scaleX(${p})`;
     caps.current.forEach((el,i)=>{if(!el)return;const [a,b]=P.captions[i].at,on=p>=a&&p<=b;el.style.opacity=on?1:0;el.style.transform=`translateY(${on?0:16}px)`})}});
  },root);
  return()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);gc.revert();mm.revert();imgs.fill(null)};
 },[]);
 return(<section id="walkthrough" ref={root} className="relative h-screen w-full overflow-hidden bg-ink text-cream">
  {failed?<div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:`url(${fr(1)})`}}/>:<canvas ref={cv} className="absolute inset-0 h-full w-full" aria-label="Scroll-driven architectural walkthrough"/>}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"/>
  {P.captions.map((c,i)=><div key={i} ref={el=>caps.current[i]=el} style={{opacity:0,transition:'opacity .6s,transform .6s'}} className="pointer-events-none absolute bottom-16 left-6 max-w-[80vw] md:bottom-24 md:left-16">
   <p className="eyebrow mb-3 opacity-70">0{i+1} / 04</p><h3 className="h-xl text-4xl md:text-7xl">{c.t}</h3><p className="mt-3 text-sm opacity-80 md:text-base">{c.s}</p></div>)}
  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/20"><div ref={bar} className="h-full origin-left bg-bronze" style={{transform:'scaleX(0)'}}/></div>
  {!ready&&!failed&&<div className="absolute inset-0 z-10 grid place-items-center bg-ink"><div className="w-64 text-center"><p className="eyebrow mb-6 opacity-70">Preparing walkthrough</p>
   <div className="h-px w-full bg-white/20"><div className="h-full bg-bronze transition-all" style={{width:`${Math.min(100,pct*10)}%`}}/></div><p className="mt-4 font-serif text-3xl italic">{Math.min(100,pct*10)}%</p></div></div>}
 </section>)}
