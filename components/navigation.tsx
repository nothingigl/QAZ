"use client";

import Link from "next/link";
import { trapFocus } from "@/lib/focus";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";


import type { Locale } from "@/types/database";

const languageNames:Record<Locale,string>={kk:"Қазақша",ru:"Русский",en:"English",tr:"Türkçe"};

export function Navigation({locale,links,extra,logo,socialLinks}:{socialLinks:string[];locale:Locale;links:string[][];extra:{menu:string;close:string;languages:string};logo:React.ReactNode}){
  const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false);
  const closeRef=useRef<HTMLButtonElement>(null),triggerRef=useRef<HTMLButtonElement>(null);
  const pathname=usePathname(),router=useRouter();
  const locales:Locale[]=["kk","ru","en","tr"];
  useEffect(()=>{const onScroll=()=> { setScrolled(scrollY>24); };onScroll();addEventListener("scroll",onScroll,{passive:true});return()=> { removeEventListener("scroll",onScroll); }},[]);
  useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";closeRef.current?.focus();const onKey=(event:KeyboardEvent)=>{trapFocus(event,document.querySelector(".menu-drawer"));if(event.key==="Escape")setOpen(false)};addEventListener("keydown",onKey);return()=>{document.body.style.overflow=previous;removeEventListener("keydown",onKey);triggerRef.current?.focus()}},[open]);
  const changeLanguage=(next:string)=>{const segments=pathname.split("/");segments[1]=next;router.push(segments.join("/")||`/${next}`)};
  return <header className={`site-header ${scrolled?"is-scrolled":""}`}><div className="container flex min-h-20 items-center justify-between gap-4">{logo}<nav className="desktop-nav" aria-label={extra.menu}>{links.map(([href,label])=><Link key={href} href={href} aria-current={pathname===href?"page":undefined}>{label}</Link>)}</nav><div className="flex items-center gap-2"><label className="language-select"><span className="sr-only">{extra.languages}</span><select value={locale} onChange={(event)=> { changeLanguage(event.target.value); }}>{locales.map((item)=><option key={item} value={item}>{languageNames[item]}</option>)}</select></label><button ref={triggerRef} className="menu-trigger" aria-label={extra.menu} aria-expanded={open} aria-controls="site-menu" onClick={()=> { setOpen(true); }}><span>{extra.menu}</span><b aria-hidden>☰</b></button></div></div>{open&&<div className="menu-layer"><button className="menu-backdrop" aria-label={extra.close} onClick={()=> { setOpen(false); }}/><aside id="site-menu" className="menu-drawer" aria-modal="true" role="dialog" aria-label={extra.menu}><button ref={closeRef} className="menu-close" onClick={()=> { setOpen(false); }}>{extra.close} <span aria-hidden>×</span></button><nav>{links.map(([href,label],index)=><Link key={href} href={href} onClick={()=> { setOpen(false); }}><span>0{index+1}</span>{label}</Link>)}</nav><div className="menu-social">{socialLinks[0]&&<a href={socialLinks[0]} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}{socialLinks[1]&&<a href={socialLinks[1]} target="_blank" rel="noopener noreferrer">2GIS ↗</a>}</div></aside></div>}</header>;
}
