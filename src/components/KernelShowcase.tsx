import { Cpu, Layers3, Terminal, Activity, Binary } from "lucide-react";
export default function KernelShowcase(){
 return <div className="dev-terminal rounded-2xl overflow-hidden text-left font-mono">
 <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10"><Terminal size={15} className="text-emerald-300"/><span className="text-xs">SYSTEMS WORKBENCH</span><span className="ml-auto text-[10px] text-slate-400">CONCEPT / 01</span></div>
 <div className="kernel-diagram p-3 sm:p-5">
 <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Conceptual architecture diagram showing user interface, system calls, kernel and memory">
 <defs><linearGradient id="chip" x2="1" y2="1"><stop stopColor="#243449"/><stop offset="1" stopColor="#111827"/></linearGradient></defs>
 <g fill="none" stroke="#506278" strokeWidth="1"><path d="M180 54V80M180 144V170M75 112H132M228 112H285"/><path className="kernel-flow" stroke="#5eead4" strokeWidth="2" d="M180 54V80M180 144V170M75 112H132M228 112H285"/></g>
 <g fill="#17212f" stroke="#41546b"><rect x="111" y="12" width="138" height="42" rx="8"/><rect x="5" y="88" width="70" height="48" rx="6"/><rect x="285" y="88" width="70" height="48" rx="6"/><rect x="111" y="170" width="138" height="38" rx="7"/></g>
 <rect x="132" y="80" width="96" height="64" rx="9" fill="url(#chip)" stroke="#5eead4"/>
 <g fill="#5eead4">{Array.from({length:6},(_,i)=><g key={i}><rect x={140+i*14} y="74" width="3" height="6"/><rect x={140+i*14} y="144" width="3" height="6"/></g>)}</g>
 <g textAnchor="middle" fontSize="10" fill="#dbeafe"><text x="180" y="29">USER MODE</text><text x="180" y="43" fill="#94a3b8" fontSize="9">UI / APPLICATION</text><text x="40" y="108">I/O</text><text x="40" y="121" fontSize="8">INTERFACE</text><text x="320" y="108">RAM</text><text x="320" y="121" fontSize="8">MEMORY</text><text x="180" y="106" fill="#5eead4" fontSize="12">KERNEL</text><text x="180" y="122" fontSize="9">CORE LAYER</text><text x="180" y="193">HARDWARE</text></g>
 </svg></div>
 <div className="grid grid-cols-2 gap-2 px-4 pb-4">{[{Icon:Cpu,t:"System internals"},{Icon:Layers3,t:"User / kernel layers"},{Icon:Binary,t:"Low-level concepts"},{Icon:Activity,t:"Interface design"}].map(({Icon,t})=><div key={t} className="rounded-lg border border-white/10 bg-white/5 p-2.5 flex items-center gap-2 text-[10px] sm:text-xs text-slate-300"><Icon size={15} className="shrink-0 text-cyan-300"/>{t}</div>)}</div>
 <div className="px-4 py-3 border-t border-white/10 text-[10px] text-slate-400 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Architecture visualization · not live telemetry</div>
 </div>;
}
