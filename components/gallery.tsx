"use client";

import Image from "next/image";
import { loopFocus } from "@/lib/dialog";
import { useEffect,useRef,useState } from "react";

export function Gallery({photos,labels}:{photos:{src:string;alt:string}[];labels:{open:string;close:string;previous:string;next:string}}) {
  const [active,setActive]=useState<number|null>(null);
  const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement|null>(null);
  const open=active!==null;
  useEffect(()=>{
    if(!open)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";dialog.current?.showModal();
    return()=>{dialog.current?.close();document.body.style.overflow=previous;trigger.current?.focus();};
  },[open]);
  function move(direction:number){setActive((value)=>value===null?null:(value+direction+photos.length)%photos.length);}
  if(!photos.length)return null;
  return <><div className="gallery-grid">{photos.map((photo,index)=><button key={photo.src} aria-label={`${labels.open}: ${photo.alt}`} onClick={(event)=>{trigger.current=event.currentTarget;setActive(index);}}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 50vw, 33vw"/><span aria-hidden>↗</span></button>)}</div><dialog ref={dialog} className="lightbox" aria-label={active===null?labels.open:photos[active].alt} onCancel={()=>{setActive(null);}} onClick={(event)=>{if(event.target===event.currentTarget)setActive(null);}} onKeyDown={(event)=>{loopFocus(event,()=>{setActive(null);});if(event.key==="ArrowLeft")move(-1);if(event.key==="ArrowRight")move(1);}}><div className="lightbox-inner"><button className="lightbox-close" onClick={()=>{setActive(null);}}>{labels.close} ×</button>{active!==null&&<><div className="lightbox-image"><Image src={photos[active].src} alt={photos[active].alt} fill sizes="90vw"/></div><p>{photos[active].alt}</p><div className="lightbox-controls"><button onClick={()=>{move(-1);}}>← {labels.previous}</button><span>{active+1} / {photos.length}</span><button onClick={()=>{move(1);}}>{labels.next} →</button></div></>}</div></dialog></>;
}
