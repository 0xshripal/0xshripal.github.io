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
 const index=options.findIndex(option=>option.id===pref);
 const current=options[index];
 const next=options[(index+1)%options.length];
 const Icon=current.Icon;
 return <button type="button" title={current.label+" theme · Click for "+next.label} aria-label={current.label+" theme selected. Switch to "+next.label+" theme"} onClick={()=>setPref(p=>options[(options.findIndex(o=>o.id===p)+1)%options.length].id)} className="theme-switch inline-flex shrink-0 items-center justify-center h-9 w-9 rounded-xl border border-border bg-card hover:bg-muted hover:text-foreground transition-colors"><Icon size={17} aria-hidden="true"/></button>;
}
