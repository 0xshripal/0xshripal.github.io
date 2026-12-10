import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const layers = [
 { label:"APP", title:"Application / user mode", description:"Programs run in isolated user-space processes. They use operating system services through documented APIs and system calls.", details:[["Process","Private virtual address space"],["Interface","Libraries and system calls"],["Examples","Desktop apps, scripts, game tools"]] },
 { label:"KERNEL", title:"Kernel / privileged mode", description:"The operating system manages processes, virtual memory, device access and permissions. It mediates requests from user-space applications.", details:[["Scheduler","Allocates processor time"],["Memory manager","Maps virtual memory to physical resources"],["Drivers","Coordinate supported hardware access"]] },
 { label:"HW", title:"Hardware / execution", description:"Processors execute instructions, memory stores working data, and devices communicate through hardware interfaces.", details:[["CPU","Instruction execution"],["RAM","Working memory"],["I/O","Storage and peripheral devices"]] },
] as const;

export default function KernelShowcase() {
 const [selected,setSelected]=useState(1);
 const [hover,setHover]=useState<number|null>(null);
 const active=hover ?? selected;
 const reduced=useReducedMotion();
 const current=layers[active];
 return <figure className="technical-figure min-w-0 m-0">
  <svg viewBox="0 0 440 350" role="group" aria-label="Interactive software architecture. Select a layer to inspect it." className="block w-full h-auto" onPointerLeave={()=>setHover(null)}>
   <defs><pattern id="draft-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeOpacity=".07"/></pattern></defs>
   <rect width="440" height="350" fill="url(#draft-grid)"/>
   <g fill="none" stroke="currentColor" strokeOpacity=".26" strokeWidth="1" strokeDasharray="4 5" pointerEvents="none"><path d="M83 94V258M217 32V196M350 94V258M217 157V321"/></g>
   {[2,1,0].map(layer=>{
    const on=active===layer;
    return <motion.g key={layer} initial={false} animate={{y:layer*76+(on?-8:0)}} transition={{duration:reduced?0:.28,ease:[.22,1,.36,1]}} role="button" tabIndex={0} aria-label={layers[layer].title} aria-pressed={on} onPointerEnter={e=>{if(e.pointerType==="mouse")setHover(layer)}} onFocus={()=>setHover(layer)} onBlur={()=>setHover(null)} onClick={()=>{setSelected(layer);setHover(null)}} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected(layer);setHover(null)}}} style={{cursor:"pointer"}}>
     <path d="M83 94L217 32L350 94L217 157Z" fill={on?"hsl(var(--brand-tint))":"hsl(var(--card))"} stroke={on?"hsl(var(--brand))":"hsl(var(--border))"} strokeWidth={on?1.8:1.2}/>
     <path d="M83 94V104L217 167L350 104V94L217 157Z" fill={on?"hsl(var(--brand-tint))":"hsl(var(--muted))"} stroke={on?"hsl(var(--brand))":"hsl(var(--border))"} strokeWidth="1"/>
     <g pointerEvents="none" transform="matrix(1 -.46 1 .46 112 94)" stroke={on?"hsl(var(--brand))":"currentColor"} strokeWidth="1.2" strokeOpacity={on?.85:.38} fill="none">
     {layer===0?<><rect x="8" y="8" width="78" height="78" rx="2"/><path d="M8 23H86M20 36H62M20 48H75M20 60H50"/><rect x="20" y="68" width="24" height="8"/></>:layer===1?<><rect x="24" y="24" width="48" height="48"/><rect x="34" y="34" width="28" height="28"/>{[0,1,2,3,4].map(i=><path key={i} d={'M'+(28+i*10)+' 24V10M'+(28+i*10)+' 72V86M24 '+(28+i*10)+'H10M72 '+(28+i*10)+'H86'}/>)}</>:<><rect x="8" y="8" width="78" height="78"/><path d="M20 20H40V40H65V75M20 75V60H40M75 20V38H55"/><circle cx="20" cy="20" r="3"/><circle cx="65" cy="75" r="3"/><circle cx="75" cy="20" r="3"/></>}
     </g>
     <path d="M350 94H365" stroke={on?"hsl(var(--brand))":"currentColor"} strokeOpacity=".65"/>
     <rect x="363" y="75" width="76" height="38" fill="transparent"/>
     <text x="371" y="98" fill={on?"hsl(var(--brand))":"currentColor"} fontSize="11" fontWeight={on?600:400} fontFamily="monospace">{layers[layer].label}</text>
    </motion.g>
   })}
  </svg>
  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs font-mono text-muted-foreground"><span>Fig. 01 — Software layers</span><span>Hover or tap to inspect</span></figcaption>
  <div className="flex border-b border-border mt-4" role="group" aria-label="Select architecture layer" onPointerLeave={()=>setHover(null)}>
   {layers.map((layer,i)=><button key={layer.label} type="button" aria-pressed={active===i} onPointerEnter={e=>{if(e.pointerType==="mouse")setHover(i)}} onClick={()=>{setSelected(i);setHover(null)}} className={'flex-1 min-h-11 text-xs font-mono border-b-2 transition-colors '+(active===i?'border-current brand-text':'border-transparent text-muted-foreground hover:text-foreground')}>{layer.label}</button>)}
  </div>
  <div className="pt-4 min-h-[230px]" aria-live="polite">
   <motion.div key={active} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.2}}>
    <h2 className="text-base font-semibold tracking-tight">{current.title}</h2>
    <p className="text-sm text-muted-foreground leading-relaxed mt-2">{current.description}</p>
    <dl className="mt-3 text-xs">{current.details.map(([term,detail])=><div key={term} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-2 py-2 border-t border-border"><dt className="font-mono brand-text">{term}</dt><dd className="text-muted-foreground">{detail}</dd></div>)}</dl>
   </motion.div>
  </div>
 </figure>;
}
