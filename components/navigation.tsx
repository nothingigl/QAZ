"use client";

import Image from "next/image";
import { loopFocus } from "@/lib/dialog";
import { useEffect,useRef,useState } from "react";
import type { Locale } from "@/types/content";

const languages={ru:"Русский",kk:"Қазақша",en:"English",tr:"Türkçe"};
export function Navigation({locale,links,labels,map,current}:{locale:Locale;links:string[][];labels:{menu:string;close:string;languages:string;route:string};map:string;current:string}) {
  const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    if(!open)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";dialog.current?.showModal();
    return()=>{dialog.current?.close();document.body.style.overflow=previous;trigger.current?.focus();};
  },[open]);
  function changeLanguage(language:string){const parts=location.pathname.split("/");parts[1]=language;location.assign(parts.join("/"));}
  return <header className="site-header"><a href={`/${locale}`} className="brand" aria-label="QAZBEK’S COFFEE"><Image src="/logo.jpg" alt="" width={44} height={44}/><span>QAZBEK’S{" "}<small>COFFEE</small></span></a><nav className="desktop-nav" aria-label={labels.menu}>{links.map(([href,label])=><a key={href} href={href} aria-current={href===current?"page":undefined}>{label}</a>)}</nav><div className="header-actions"><label className="language-select"><span className="sr-only">{labels.languages}</span><select value={locale} onChange={(event)=>{changeLanguage(event.target.value);}}>{Object.entries(languages).map(([language,name])=><option value={language} key={language}>{name}</option>)}</select></label><a className="button header-route" href={map} target="_blank" rel="noopener noreferrer">{labels.route} ↗</a><button ref={trigger} className="menu-trigger" aria-label={labels.menu} aria-expanded={open} aria-haspopup="dialog" onClick={()=>{setOpen(true);}}><span aria-hidden>☰</span></button></div><dialog ref={dialog} className="menu-dialog" onKeyDown={(event)=>{loopFocus(event,()=>{setOpen(false);});}} aria-label={labels.menu} onCancel={()=>{setOpen(false);}} onClick={(event)=>{if(event.target===event.currentTarget)setOpen(false);}}><div className="menu-inner"><button className="menu-close" onClick={()=>{setOpen(false);}}>{labels.close} ×</button><nav>{links.map(([href,label],index)=><a key={href} href={href} onClick={()=>{setOpen(false);}}><span>0{index+1}</span>{label}</a>)}</nav><a href={map} target="_blank" rel="noopener noreferrer" className="button button-light">{labels.route} ↗</a></div></dialog></header>;
}
