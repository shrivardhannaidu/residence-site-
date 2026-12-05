import {useEffect,useRef} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Walkthrough from './Walkthrough';import * as S from './Sections';gsap.registerPlugin(ScrollTrigger);
export default function App(){const root=useRef(),bar=useRef();
 useEffect(()=>{const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const gc=gsap.context(()=>{
   gsap.to(bar.current,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
   if(reduce)return;
   gsap.from('[data-hero]',{y:40,opacity:0,duration:1.4,stagger:.15,ease:'power3.out',delay:.2});
   gsap.utils.toArray('[data-r]').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  },root);return()=>gc.revert()},[]);
 return(<div ref={root}><div ref={bar} className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-bronze" style={{transform:'scaleX(0)'}}/>
  <S.Nav/><S.Hero/><Walkthrough/><S.Intro/><S.Residences/><S.Interiors/><S.Amenities/><S.Plans/><S.Location/><S.Gallery/><S.Enquire/><S.Footer/></div>)}
