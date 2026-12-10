export default function KernelShowcase() {
 return <figure className="technical-figure min-w-0 m-0">
  <svg viewBox="0 0 440 340" role="img" aria-label="Illustrative exploded layers of a computer system" className="w-full h-auto">
   <defs>
    <pattern id="draft-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeOpacity=".07"/></pattern>
   </defs>
   <rect x="0" y="0" width="440" height="340" fill="url(#draft-grid)"/>
   <g fill="none" stroke="currentColor" strokeOpacity=".26" strokeWidth="1" strokeDasharray="4 5"><path d="M83 94V258M217 32V196M350 94V258M217 157V321"/></g>
   {[0,1,2].map((layer)=><g key={layer} transform={'translate(0 '+(layer*76)+')'}>
    <path d="M83 94L217 32L350 94L217 157Z" fill={layer===1?"hsl(var(--brand-tint))":"hsl(var(--card))"} stroke={layer===1?"hsl(var(--brand))":"hsl(var(--border))"} strokeWidth="1.4"/>
    <path d="M83 94V104L217 167L350 104V94M217 157V167" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1"/>
    <g transform="matrix(1 -.46 1 .46 112 94)" stroke={layer===1?"hsl(var(--brand))":"currentColor"} strokeWidth="1.2" strokeOpacity={layer===1?".8":".38"} fill="none">
     {layer===0?<><rect x="8" y="8" width="78" height="78" rx="2"/><path d="M8 23H86M20 36H62M20 48H75M20 60H50"/></>:layer===1?<><rect x="24" y="24" width="48" height="48"/><rect x="34" y="34" width="28" height="28"/>{[0,1,2,3,4].map(i=><path key={i} d={'M'+(28+i*10)+' 24V10M'+(28+i*10)+' 72V86M24 '+(28+i*10)+'H10M72 '+(28+i*10)+'H86'}/>)}</>:<><rect x="8" y="8" width="78" height="78"/><path d="M20 20H40V40H65V75M20 75V60H40M75 20V38H55"/><circle cx="20" cy="20" r="3"/><circle cx="65" cy="75" r="3"/><circle cx="75" cy="20" r="3"/></>}
    </g>
    <path d="M350 94H365" stroke="currentColor" strokeOpacity=".5"/>
    <text x="371" y="98" fill="currentColor" fontSize="10" fontFamily="monospace">{["APP","KERNEL","HW"][layer]}</text>
   </g>)}
  </svg>
  <figcaption className="flex items-start justify-between gap-4 border-t border-border pt-3 text-xs font-mono text-muted-foreground"><span>Fig. 01 — Software layers</span><span>Concept sketch</span></figcaption>
 </figure>;
}
