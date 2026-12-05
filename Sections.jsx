import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {fr,P} from './config';
const Img=({f,cls='',alt})=><div className={`img-wrap ${cls}`}><img src={fr(f)} alt={alt||''} loading="lazy" width="1024" height="576"/></div>;
const Head=({n,k,t})=><div data-r className="mb-14 md:mb-20"><p className="eyebrow mb-5 text-taupe">{n} — {k}</p><h2 className="h-xl max-w-4xl text-5xl md:text-8xl">{t}</h2></div>;
export const Nav=()=>{const [s,setS]=useState(false),[o,setO]=useState(false);
 useEffect(()=>{const f=()=>setS(scrollY>80);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 const go=id=>{setO(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};
 return(<header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${s?'bg-cream/85 text-ink backdrop-blur-md py-4':'text-cream py-7'}`}>
  <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-16"><button onClick={()=>scrollTo({top:0,behavior:'smooth'})} className="text-lg tracking-tight">{P.name}</button>
  <nav className="hidden gap-9 text-sm lg:flex">{P.nav.slice(0,6).map(([l,id])=><button key={id} onClick={()=>go(id)} className="opacity-80 hover:opacity-100">{l}</button>)}</nav>
  <button onClick={()=>go('enquire')} className={`btn hidden lg:inline-flex ${s?'':'btn-light'}`}>Book a Visit ↗</button>
  <button className="lg:hidden" aria-label="Menu" onClick={()=>setO(!o)}>{o?'Close':'Menu'}</button></div>
  {o&&<div className="absolute inset-x-0 top-full bg-cream px-6 py-8 text-ink lg:hidden">{P.nav.map(([l,id])=><button key={id} onClick={()=>go(id)} className="block py-3 text-3xl font-light">{l}</button>)}</div>}
 </header>)};
export const Hero=()=><section className="relative flex h-screen min-h-[640px] items-end overflow-hidden bg-ink text-cream">
 <img src={fr(1)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchpriority="high"/>
 <div className="absolute inset-0 bg-gradient-to-b from-[#9a8878]/60 via-black/10 to-black/70"/>
 <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-16 md:px-16 md:pb-20">
  <p className="eyebrow mb-6 opacity-80">{P.tag}</p>
  <h1 data-hero className="h-xl text-[13vw] md:text-[8vw]">Beyond Architecture.<br/><span className="font-serif italic">A New Way of Living.</span></h1>
  <div data-hero className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end"><p className="max-w-md text-sm leading-relaxed opacity-85 md:text-base">[Short supporting description — a single sentence on the project's character and promise.]</p>
   <div className="flex items-center gap-8"><button className="btn btn-light" onClick={()=>document.getElementById('walkthrough').scrollIntoView({behavior:'smooth'})}>Explore project ↓</button>
   <span className="eyebrow hidden opacity-70 md:block">Scroll</span></div></div></div></section>;
export const Intro=()=><section id="intro" className="mx-auto max-w-[1500px] px-6 py-28 md:px-16 md:py-48">
 <Head n="03" k="Introduction" t={P.intro.h}/>
 <div className="grid gap-12 md:grid-cols-12"><Img f={50} cls="aspect-[3/4] md:col-span-5" alt="Facade"/>
  <div className="flex flex-col justify-between md:col-span-6 md:col-start-7"><p data-r className="font-serif text-3xl italic leading-snug md:text-5xl ph">{P.intro.p}</p>
   <div className="mt-14 grid gap-8 sm:grid-cols-3">{P.intro.pillars.map(([a,b])=><div data-r key={a} className="border-t border-ink/20 pt-5"><p className="eyebrow mb-3">{a}</p><p className="text-sm text-ink/70 ph">{b}</p></div>)}</div>
   <Img f={300} cls="mt-14 aspect-[16/9]" alt="View"/></div></div></section>;
export const Residences=()=>{const [a,setA]=useState(0),r=P.residences[a];
 return(<section id="residences" className="bg-ink py-28 text-cream md:py-48"><div className="mx-auto max-w-[1500px] px-6 md:px-16">
  <Head n="04" k="The Residences" t="Three ways to live above the city."/>
  <div className="mb-10 flex gap-8 border-b border-white/15">{P.residences.map((x,i)=><button key={x.k} onClick={()=>setA(i)} className={`pb-4 text-2xl font-light md:text-4xl ${i===a?'border-b border-bronze text-cream':'text-cream/40'}`}>{x.k}</button>)}</div>
  <div className="grid gap-10 md:grid-cols-12"><Img f={r.f} cls="aspect-[16/10] md:col-span-7" alt={r.k}/>
   <div className="md:col-span-5"><p className="eyebrow mb-4 text-bronze">{r.k} Residence</p><p className="ph mb-8 font-serif text-4xl italic">{r.size}</p>
    <ul className="mb-10 space-y-3 text-sm text-cream/75">{r.pts.map(p=><li key={p} className="border-b border-white/10 pb-3 ph">{p}</li>)}</ul>
    <div className="grid aspect-[4/3] place-items-center border border-dashed border-white/30 text-center text-xs tracking-widest text-cream/50">FLOOR-PLAN PREVIEW<br/>[Upload {r.k} plan]</div></div></div></div></section>)};
export const Interiors=()=><section id="interiors" className="mx-auto max-w-[1500px] px-6 py-28 md:px-16 md:py-48"><Head n="05" k="Interior Design" t="Every room, composed."/>
 <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">{P.interiors.map(([t,f,c])=><figure data-r key={t} className={c.split(' ').filter(x=>x.startsWith('md:')).join(' ')}><Img f={f} cls={c.split(' ').filter(x=>x.startsWith('aspect')).join(' ')} alt={t}/><figcaption className="eyebrow mt-4 text-taupe">{t}</figcaption></figure>)}</div>
 <p className="ph mt-10 text-xs">Note: Dining &amp; kitchen use nearest frames — swap frame numbers in config.js.</p></section>;
export const Amenities=()=><section id="amenities" className="bg-sand/50 py-28 md:py-48"><div className="mx-auto max-w-[1500px] px-6 md:px-16"><Head n="06" k="Amenities" t="Life beyond the front door."/>
 <div className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">{P.amenities.map((a,i)=><div data-r key={a} className="group relative min-h-[260px] overflow-hidden bg-cream p-7 transition-colors duration-500 hover:bg-ink hover:text-cream">
  <span className="font-serif text-xl italic text-taupe">0{i+1}</span><div className="absolute inset-x-7 bottom-7"><h3 className="text-2xl font-light transition-transform duration-500 group-hover:-translate-y-2">{a}</h3><p className="ph mt-2 text-xs opacity-0 transition-opacity duration-500 group-hover:opacity-100">[Description / image]</p></div></div>)}</div></div></section>;
export const Plans=()=><section className="mx-auto max-w-[1500px] px-6 py-28 md:px-16 md:py-48"><Head n="07" k="Architecture & Plans" t="Drawn with precision."/>
 <div className="grid gap-6 md:grid-cols-3">{['Floor-plan preview','Apartment layouts','Building elevation'].map((t,i)=><div data-r key={t}>{i===2?<Img f={1} cls="aspect-[3/4]" alt="Elevation"/>:<div className="grid aspect-[3/4] place-items-center border border-dashed border-taupe text-xs tracking-widest text-taupe">[UPLOAD PLAN]</div>}<p className="eyebrow mt-4">{t}</p></div>)}</div>
 <p className="ph mt-12 max-w-xl">[Space planning information — ceiling heights, orientation, units per floor, lifts.]</p></section>;
export const Location=()=><section id="location" className="bg-ink py-28 text-cream md:py-48"><div className="mx-auto grid max-w-[1500px] gap-14 px-6 md:grid-cols-2 md:px-16">
 <div><Head n="08" k="Location" t="At the centre of it all."/><p className="ph mb-10 max-w-md text-cream/80">{P.location.p}</p>
  <div className="grid gap-8 sm:grid-cols-2">{[['Connectivity',P.location.conn],['Nearby',P.location.near]].map(([t,l])=><div key={t}><p className="eyebrow mb-4 text-bronze">{t}</p>{l.map(x=><p key={x} className="ph border-b border-white/10 py-3 text-sm">{x}</p>)}</div>)}</div></div>
 <div className="grid min-h-[420px] place-items-center border border-dashed border-white/30 text-xs tracking-widest text-cream/50">[EMBED MAP — Google Maps iframe]</div></div></section>;
export const Gallery=()=>{const [o,setO]=useState(null);
 useEffect(()=>{const k=e=>{if(e.key==='Escape')setO(null);if(o!==null&&e.key==='ArrowRight')setO((o+1)%P.gallery.length);if(o!==null&&e.key==='ArrowLeft')setO((o+P.gallery.length-1)%P.gallery.length)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[o]);
 const span=['md:col-span-8','md:col-span-4','md:col-span-4','md:col-span-8','md:col-span-6','md:col-span-6','md:col-span-12','md:col-span-12'];
 return(<section id="gallery" className="mx-auto max-w-[1500px] px-6 py-28 md:px-16 md:py-48"><Head n="09" k="Gallery" t="The project, in frames."/>
  <div className="grid gap-4 md:grid-cols-12">{P.gallery.map((f,i)=><button key={i} data-r onClick={()=>setO(i)} className={`${span[i]} text-left`} aria-label="Open image"><Img f={f} cls={i>=6?'aspect-[21/9]':'aspect-[16/10]'}/></button>)}</div>
  {o!==null&&<div className="fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-4" onClick={()=>setO(null)}><img src={fr(P.gallery[o])} alt="" className="max-h-[88vh] max-w-full object-contain"/>
   <button className="absolute right-6 top-6 text-cream" aria-label="Close">Close ✕</button>
   <button className="absolute left-4 top-1/2 text-3xl text-cream" aria-label="Previous" onClick={e=>{e.stopPropagation();setO((o+P.gallery.length-1)%P.gallery.length)}}>‹</button>
   <button className="absolute right-4 top-1/2 text-3xl text-cream" aria-label="Next" onClick={e=>{e.stopPropagation();setO((o+1)%P.gallery.length)}}>›</button></div>}</section>)};
export const Enquire=()=>{const [v,setV]=useState({name:'',phone:'',email:'',cfg:''}),[er,setEr]=useState({}),[ok,setOk]=useState(false);
 const submit=e=>{e.preventDefault();const x={};if(v.name.trim().length<2)x.name='Please enter your name';if(!/^[+\d][\d\s-]{7,14}$/.test(v.phone.trim()))x.phone='Enter a valid phone number';
  if(!/^\S+@\S+\.\S+$/.test(v.email))x.email='Enter a valid email';if(!v.cfg)x.cfg='Select a configuration';setEr(x);
  if(!Object.keys(x).length){/* TODO: POST `v` to your CRM / form endpoint here */setOk(true)}};
 const wa=`https://wa.me/${P.whatsapp}?text=${encodeURIComponent(`Hello, I'd like to enquire about ${P.name}${v.cfg?` (${v.cfg})`:''}.`)}`;
 const F=({k,l,t='text'})=><label className="block"><span className="eyebrow text-taupe">{l}</span><input type={t} value={v[k]} onChange={e=>setV({...v,[k]:e.target.value})}/>{er[k]&&<span className="text-xs text-red-700">{er[k]}</span>}</label>;
 return(<section id="enquire" className="relative overflow-hidden bg-[#9a8878] py-28 text-cream md:py-48"><img src={fr(300)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy"/>
  <div className="relative mx-auto grid max-w-[1500px] gap-14 px-6 md:grid-cols-2 md:px-16"><div><p className="eyebrow mb-5">10 — Enquire</p><h2 className="h-xl text-5xl md:text-8xl">Your Next Chapter <span className="font-serif italic">Starts Here.</span></h2></div>
  <div className="bg-cream p-8 text-ink md:p-12">{ok?<div className="py-16 text-center"><p className="font-serif text-5xl italic">Thank you.</p><p className="mt-4 text-sm text-ink/70">Your enquiry has been received. Our team will be in touch shortly.</p></div>:
   <form onSubmit={submit} noValidate className="space-y-7"><F k="name" l="Full name"/><F k="phone" l="Phone number" t="tel"/><F k="email" l="Email" t="email"/>
    <label className="block"><span className="eyebrow text-taupe">Configuration</span><select value={v.cfg} onChange={e=>setV({...v,cfg:e.target.value})}><option value="">Select…</option>{P.residences.map(r=><option key={r.k}>{r.k}</option>)}</select>{er.cfg&&<span className="text-xs text-red-700">{er.cfg}</span>}</label>
    <div className="flex flex-wrap gap-4 pt-4"><button className="btn bg-ink text-cream">Submit enquiry →</button><a className="btn" href={wa} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></form>}</div></div></section>)};
export const Footer=()=><footer className="bg-ink px-6 py-16 text-cream md:px-16"><div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-4">
 <div><p className="text-2xl">{P.name}</p><p className="mt-2 text-sm opacity-60">{P.tag}</p></div>
 <div className="space-y-2 text-sm">{P.nav.map(([l,id])=><a key={id} href={`#${id}`} className="block opacity-70 hover:opacity-100">{l}</a>)}</div>
 <div className="ph space-y-2 text-sm"><p>{P.phone}</p><p>{P.email}</p><p>{P.address}</p><p>{P.rera}</p></div>
 <div className="space-y-2 text-sm">{P.social.map(s=><a key={s} href="#" className="block opacity-70 hover:opacity-100">{s}</a>)}</div></div>
 <div className="mx-auto mt-14 flex max-w-[1500px] flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs opacity-60"><p>© {new Date().getFullYear()} {P.name}. All rights reserved.</p><a href="#" className="ph">Privacy policy [link]</a></div></footer>;
