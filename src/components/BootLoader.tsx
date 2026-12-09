import { useEffect,useState,type CSSProperties } from "react";
export default function BootLoader(){
 const [visible,setVisible]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
 useEffect(()=>{const id=window.setTimeout(()=>setVisible(false),920);return()=>window.clearTimeout(id);},[]);
 if(!visible)return null;
 return <div className="boot-sequence" aria-hidden="true"><div className="boot-slices">{Array.from({length:5},(_,i)=><div className="boot-slice" key={i} style={{"--slice":i} as CSSProperties}/>)}</div><div className="boot-message w-[min(80vw,340px)]"><div className="text-[10px] font-mono tracking-[.24em] text-muted-foreground mb-3">PORTFOLIO / 0X</div><div className="text-3xl tracking-tight font-semibold">Shripal Singh</div><div className="mt-5 h-[2px] bg-border"><div className="boot-progress"/></div></div></div>;
}
