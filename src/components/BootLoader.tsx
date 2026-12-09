import { useEffect,useState,type CSSProperties } from "react";
export default function BootLoader(){
 const [visible,setVisible]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
 useEffect(()=>{const id=window.setTimeout(()=>setVisible(false),1650);return()=>window.clearTimeout(id);},[]);
 if(!visible)return null;
 return <div className="boot-sequence" aria-hidden="true"><div className="boot-slices">{Array.from({length:6},(_,i)=><div className="boot-slice" key={i} style={{"--slice":i} as CSSProperties}/>)}</div><div className="boot-message w-[min(85vw,420px)]"><div className="text-[10px] tracking-[.35em] text-slate-400 mb-3">0X / INTERFACE INIT</div><div className="text-3xl sm:text-4xl tracking-tight font-semibold">Shripal Singh<span className="text-emerald-400">_</span></div><div className="text-xs text-slate-400 mt-3 mb-6">LOADING WORKSPACE / SYSTEM READY</div><div className="h-[2px] bg-white/10"><div className="boot-progress"/></div></div></div>;
}
