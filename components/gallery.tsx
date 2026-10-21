"use client";

import Image from "next/image";
import { trapFocus } from "@/lib/focus";
import { useEffect, useRef, useState } from "react";

interface Item {id:string;src:string;alt:string;caption:string}
interface Labels {open:string;close:string;previous:string;next:string}

export function Gallery({items,labels}:{items:Item[];labels:Labels}){
  const [active,setActive]=useState<number|null>(null),closeRef=useRef<HTMLButtonElement>(null),lastTrigger=useRef<HTMLButtonElement|null>(null);
  const close=()=> { setActive(null); },move=(delta:number)=> { setActive((value)=>value===null?null:(value+delta+items.length)%items.length); };
  useEffect(()=>{if(active===null)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";closeRef.current?.focus();const key=(event:KeyboardEvent)=>{trapFocus(event,document.querySelector(".lightbox-content"));if(event.key==="Escape")close();if(event.key==="ArrowLeft")move(-1);if(event.key==="ArrowRight")move(1)};addEventListener("keydown",key);return()=>{document.body.style.overflow=previous;removeEventListener("keydown",key);lastTrigger.current?.focus()}},[active,items.length]);
  if(!items.length)return <div className="gallery-empty" aria-hidden>{Array.from({length:6},(_,index)=><span key={index}>Q.</span>)}</div>;
  return <><div className="gallery-grid">{items.map((item,index)=><button key={item.id} ref={(node)=>{if(node&&active===index)lastTrigger.current=node}} onClick={(event)=>{lastTrigger.current=event.currentTarget;setActive(index)}} aria-label={`${labels.open}: ${item.alt}`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 767px) 50vw, 33vw"/><span>{item.caption}</span></button>)}{Array.from({length:Math.max(0,6-items.length)},(_,index)=><div className="gallery-slot" aria-hidden="true" key={`empty-${String(index)}`}>Q.</div>)}</div>{active!==null&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={items[active].alt}><button className="lightbox-backdrop" onClick={close} aria-label={labels.close}/><div className="lightbox-content"><button ref={closeRef} className="lightbox-close" onClick={close}>{labels.close} ×</button><div className="lightbox-image"><Image src={items[active].src} alt={items[active].alt} fill sizes="90vw"/></div>{items[active].caption&&<p>{items[active].caption}</p>}<div className="lightbox-controls"><button onClick={()=> { move(-1); }}>← {labels.previous}</button><span>{active+1} / {items.length}</span><button onClick={()=> { move(1); }}>{labels.next} →</button></div></div></div>}</>;
}
