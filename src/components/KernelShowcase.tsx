import { ArrowUpRight, Code2, Cpu, Layers3 } from "lucide-react";
const disciplines=[{Icon:Cpu,title:"Systems programming",detail:"Operating systems · C / C++"},{Icon:Layers3,title:"Software internals",detail:"Architecture · Debugging"},{Icon:Code2,title:"Interface development",detail:"React · TypeScript · C#"}];
export default function KernelShowcase(){
 return <aside className="systems-panel min-w-0 rounded-2xl border border-border bg-card text-left overflow-hidden">
 <div className="flex justify-between items-center gap-3 px-5 sm:px-6 py-4 border-b border-border"><span className="text-sm font-semibold tracking-tight">Engineering focus</span><span className="shrink-0 text-[10px] font-mono tracking-wider text-muted-foreground">01 / STUDY</span></div>
 <div className="px-5 sm:px-6 pt-5"><div className="text-[11px] uppercase tracking-widest brand-text font-mono">System architecture</div><h2 className="mt-2 text-2xl font-semibold tracking-tight">From interface to core.</h2></div>
 <div className="systems-diagram mx-5 sm:mx-6 mt-5 rounded-xl border border-border bg-muted/30 p-3">
 <svg viewBox="0 0 360 186" className="w-full h-auto text-foreground" role="img" aria-label="Conceptual software stack from applications through operating systems to hardware">
 <g transform="translate(0 18)"><g fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1"><path d="M180 40V58M180 94V112M78 76H112M248 76H282"/><rect x="108" y="8" width="144" height="32" rx="5"/><rect x="112" y="58" width="136" height="36" rx="5"/><rect x="108" y="112" width="144" height="30" rx="5"/><rect x="8" y="62" width="70" height="28" rx="5"/><rect x="282" y="62" width="70" height="28" rx="5"/></g>
 <path className="arch-wire" fill="none" strokeWidth="1.4" d="M180 40V58M180 94V112M78 76H112M248 76H282"/>
 <rect x="112" y="58" width="136" height="36" rx="5" fill="hsl(var(--brand) / .10)" stroke="hsl(var(--brand) / .6)"/>
 <g stroke="hsl(var(--brand-secondary))" strokeOpacity=".45" fill="none" strokeWidth=".8"><path d="M16 12H55L78 35H100M344 12H305L282 35H260M16 136H55L78 112H100M344 136H305L282 112H260"/><circle cx="16" cy="12" r="2"/><circle cx="344" cy="12" r="2"/><circle cx="16" cy="136" r="2"/><circle cx="344" cy="136" r="2"/></g>
 <g fill="currentColor" fontSize="11" textAnchor="middle" fontFamily="monospace"><text x="180" y="28">APPLICATIONS</text><text x="180" y="79" fontWeight="600">KERNEL / OS</text><text x="180" y="131">HARDWARE</text><text x="43" y="80" fontSize="10">I/O</text><text x="317" y="80" fontSize="10">MEMORY</text></g>
 </g></svg>
 </div>
 <div className="px-5 sm:px-6 py-3">{disciplines.map(({Icon,title,detail})=><div key={title} className="flex items-center gap-3 py-3 border-b border-border last:border-0"><div className="systems-icon shrink-0 rounded-lg p-2"><Icon size={17}/></div><div className="min-w-0"><div className="text-sm font-medium">{title}</div><div className="text-xs text-muted-foreground mt-0.5">{detail}</div></div></div>)}</div>
 <a href="#stack" className="flex items-center justify-between border-t border-border px-5 sm:px-6 py-4 text-xs font-medium hover:bg-muted transition-colors">Explore technologies <ArrowUpRight size={14}/></a>
 </aside>;
}
