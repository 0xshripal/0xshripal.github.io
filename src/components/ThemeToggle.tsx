import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
type Preference = "system" | "light" | "dark";
export default function ThemeToggle(){
 const [pref,setPref]=useState<Preference>(()=>{try{const p=localStorage.getItem("theme-preference");return p==="light"||p==="dark"?p:"system";}catch{return "system";}});
 useEffect(()=>{
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  const apply=()=>{const dark=pref==="dark"||(pref==="system"&&media.matches);document.documentElement.dataset.resolvedTheme=dark?"dark":"light";document.documentElement.classList.toggle("dark",dark);document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#101116":"#fafafa");};
  apply();try{localStorage.setItem("theme-preference",pref);}catch{}
  media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply);
 },[pref]);
 const options=[{id:"system",label:"System",Icon:Monitor},{id:"light",label:"Light",Icon:Sun},{id:"dark",label:"Dark",Icon:Moon}] as const;
 return <div role="group" aria-label="Color theme" className="flex shrink-0 rounded-lg border border-border bg-card p-0.5">{options.map(({id,label,Icon})=><button key={id} type="button" title={label+" theme"} aria-label={label+" theme"} aria-pressed={pref===id} onClick={()=>setPref(id)} className="theme-switch rounded-md p-1.5 sm:p-2 transition-colors"><Icon size={15}/></button>)}</div>;
}
