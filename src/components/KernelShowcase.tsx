import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
const layers = [
 { label:"APP", title:"Application / user mode", description:"Programs run in isolated user-space processes. They use operating system services through documented APIs and system calls.", details:[["Process","Private virtual address space"],["Interface","Libraries and system calls"],["Examples","Desktop apps, scripts, game tools"]] },
 { label:"KERNEL", title:"Kernel / privileged mode", description:"The operating system manages processes, virtual memory, device access and permissions. It mediates requests from user-space applications.", details:[["Scheduler","Allocates processor time"],["Memory manager","Maps virtual memory to physical resources"],["Drivers","Coordinate supported hardware access"]] },
 { label:"HW", title:"Hardware / execution", description:"Processors execute instructions, memory stores working data, and devices communicate through hardware interfaces.", details:[["CPU","Instruction execution"],["RAM","Working memory"],["I/O","Storage and peripheral devices"]] },
] as const;


const boards = [
 {nodes:[["UI",20,20],["PROCESS",136,20],["API",252,20],["WORKER",20,112],["QUEUE",136,112],["RESULT",252,112]], paths:["M72 49H136","M188 49H252","M46 78V112","M72 141H136","M188 141H252","M278 78V112","M162 78V112"]},
 {nodes:[["TASK QUEUE",12,18],["SCHEDULER",130,18],["SYSCALL",248,18],["CPU 0",12,120],["KERNEL",130,120],["CPU 1",248,120]], paths:["M92 45H130","M210 45H248","M170 72V120","M92 147H130","M210 147H248","M52 72V120","M288 72V120"]},
 {nodes:[["SOCKET 0",12,18],["MEMORY",130,18],["SOCKET 1",248,18],["PCIe",12,120],["I/O HUB",130,120],["STORAGE",248,120]], paths:["M92 45H130","M210 45H248","M170 72V120","M92 147H130","M210 147H248","M52 72V120","M288 72V120"]},
] as const;
function Board({layer, reduced}:{layer:number;reduced:boolean}) {
 const board=boards[layer];
 const width=layer===0?52:80;
 return <g transform="translate(55 74)" pointerEvents="none">
  <rect width="330" height="190" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--brand))" strokeOpacity=".55"/>
  <g stroke="currentColor" fill="none" strokeOpacity=".12">{Array.from({length:8},(_,i)=><path key={i} d={'M8 '+(8+i*24)+'H322'}/>)}</g>
  {board.paths.map((d,i)=><g key={i} fill="none"><path d={d} stroke="hsl(var(--brand))" strokeOpacity=".35" strokeWidth="2"/>{!reduced&&<path d={d} className="board-signal" style={{animationDelay:(i*.19)+'s'}} stroke="hsl(var(--brand))" strokeWidth="2" strokeDasharray="5 15"/>}</g>)}
  {board.nodes.map(([label,x,y],i)=><g key={label} transform={'translate('+x+' '+y+')'}>
   <rect width={width} height={layer===0?58:54} rx="3" fill="hsl(var(--brand-tint))" stroke="hsl(var(--brand))" strokeOpacity={i===4?1:.55}/>
   {layer!==0&&Array.from({length:5},(_,p)=><path key={p} d={'M'+(12+p*14)+' 0V-5M'+(12+p*14)+' 54V59'} stroke="hsl(var(--brand))" strokeOpacity=".55"/>)}
   <text x={width/2} y="17" textAnchor="middle" fontSize={layer===0?8:9} fontFamily="monospace" fill="currentColor">{label}</text>
   {Array.from({length:4},(_,j)=><rect key={j} x={7+j*(width-10)/4} y="27" width={(width-16)/4} height="15" rx="1" fill="hsl(var(--brand))" fillOpacity=".25" className={reduced?"":"board-cell"} style={{animationDelay:(i*.21+j*.15)+'s'}}/>)}
  </g>)}
 </g>;
}
export default function KernelShowcase(){
 const [selected,setSelected]=useState<number|null>(null);
 const [hover,setHover]=useState<number|null>(null);
 const reduced=!!useReducedMotion();
 const id=useId();
 const current=layers[hover ?? selected ?? 1];
 const inspect=(i:number)=>{setSelected(i);setHover(null)};
 return <figure className="technical-figure min-w-0 m-0">
  <svg viewBox="0 0 440 350" className="architecture-svg block w-full h-auto" role="img" aria-label={selected===null?"Exploded system architecture":layers[selected].title+" conceptual component diagram"} onPointerLeave={()=>setHover(null)}>
   <defs><pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeOpacity=".07"/></pattern></defs>
   <rect width="440" height="350" fill={'url(#'+id+')'}/>
   {selected===null&&<g fill="none" stroke="currentColor" strokeOpacity=".26" strokeDasharray="4 5"><path d="M83 94V258M217 32V196M350 94V258M217 157V321"/></g>}
   {[2,1,0].map(i=>{
    const focused=selected===i;
    const slot=selected===null?i: [0,1,2].filter(n=>n!==selected).indexOf(i);
    return <motion.g key={i} initial={false} animate={{x:selected===null?0:focused?0:slot===0?-106:106,y:selected===null?i*76-(hover===i?7:0):focused?70:225,scale:selected===null?1:focused?1:.39,opacity:focused?0:1}} transition={{duration:reduced?0:.38,ease:[.22,1,.36,1]}} className="architecture-layer" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse"&&selected===null)setHover(i)}} onClick={()=>inspect(i)} style={{pointerEvents:focused?"none":"auto",transformOrigin:"217px 94px"}}>
     <path d="M83 94L217 32L350 94L217 157Z" fill={hover===i?"hsl(var(--brand-tint))":"hsl(var(--card))"} stroke={hover===i?"hsl(var(--brand))":"hsl(var(--border))"} strokeWidth="1.5"/>
     <path d="M83 94V104L217 167L350 104V94L217 157Z" fill="hsl(var(--muted))" stroke="hsl(var(--border))"/>
     <g transform="matrix(1 -.46 1 .46 112 94)" fill="none" stroke="currentColor" strokeOpacity=".5"><rect x="8" y="8" width="78" height="78"/><rect x="24" y="24" width="46" height="46"/>{i===0?<path d="M8 23H86M20 36H62M20 48H75M20 60H50"/>:i===1?Array.from({length:5},(_,p)=><path key={p} d={'M'+(28+p*10)+' 24V10M'+(28+p*10)+' 70V86M24 '+(28+p*10)+'H10M70 '+(28+p*10)+'H86'}/>):<path d="M20 20H40V40H65V75M20 75V60H40M75 20V38H55"/>}</g>
     <path d="M350 94H365" stroke="currentColor" strokeOpacity=".5"/><text x="371" y="98" fill="currentColor" fontSize="12" fontFamily="monospace">{layers[i].label}</text>
    </motion.g>;
   })}
   {selected!==null&&<motion.g key={selected} initial={reduced?false:{opacity:0,scale:.84}} animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.34,ease:[.22,1,.36,1]}} style={{transformOrigin:"220px 165px"}}><text x="55" y="55" fontFamily="monospace" fontSize="11" fill="hsl(var(--brand))">{layers[selected].label} / COMPONENT VIEW</text><Board layer={selected} reduced={reduced}/></motion.g>}
  </svg>
  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs font-mono text-muted-foreground"><span>Fig. 01 — {selected===null?"Software layers":"Conceptual data flow"}</span><button type="button" onClick={()=>{setSelected(null);setHover(null)}} className="architecture-tab min-h-11 px-2">{selected===null?"Overview":"↖ Overview"}</button></figcaption>
  <div className="flex border-b border-border" role="group" aria-label="Inspect architecture layer">
   {layers.map((layer,i)=><button key={layer.label} type="button" aria-pressed={selected===i} onClick={()=>inspect(i)} className={'architecture-tab flex-1 min-h-11 text-xs font-mono border-b-2 '+(selected===i?'border-current brand-text':'border-transparent text-muted-foreground hover:text-foreground')}>{layer.label}</button>)}
  </div>
  <div className="architecture-details pt-4 min-h-[245px]" aria-live="polite">
   <motion.div key={current.label} initial={reduced?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.18}}>
    <h2 className="text-base font-semibold tracking-tight">{current.title}</h2><p className="text-sm text-muted-foreground leading-relaxed mt-2">{current.description}</p>
    <dl className="mt-3 text-xs">{current.details.map(([term,detail])=><div key={term} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-2 py-2 border-t border-border"><dt className="font-mono brand-text">{term}</dt><dd className="text-muted-foreground">{detail}</dd></div>)}</dl>
    {selected!==null&&<p className="text-[11px] text-muted-foreground mt-2">Illustrative animation, not live hardware telemetry.</p>}
   </motion.div>
  </div>
 </figure>;
}
