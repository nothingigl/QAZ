"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { trainingFields,blockKeys,seoPages,gallerySchema, imageSchema, menuItemSchema, reviewSchema, settingsSchema } from "@/lib/schemas";
import { locales } from "@/lib/content";
import type { ActionState } from "@/lib/actions";

const ErrorContext=createContext<Record<string,string>>({});
export function FieldError({name}:{name:string}){const errors=useContext(ErrorContext);return <span id={`error-${name}`} className="field-error">{errors[name]??""}</span>;}

type Kind = "settings"|"menu"|"gallery"|"review";
export function ContentForm({kind,action,state,children}:{kind:Kind;action:(form:FormData)=>void;state:ActionState;children:React.ReactNode}) {
  const snapshot=useRef<FormData|null>(null);
  const ref=useRef<HTMLFormElement>(null),[dirty,setDirty]=useState(false),[errors,setErrors]=useState<Record<string,string>>({});
  useEffect(()=>{const before=(event:BeforeUnloadEvent)=>{if(dirty){event.preventDefault();}};addEventListener("beforeunload",before);return()=>{removeEventListener("beforeunload",before);};},[dirty]);
  useEffect(()=>{if(state.ok){setDirty(false);snapshot.current=null;return;}if(state.message&&snapshot.current&&ref.current){for(const element of Array.from(ref.current.elements)){if(!(element instanceof HTMLInputElement||element instanceof HTMLTextAreaElement||element instanceof HTMLSelectElement))continue;const value=snapshot.current.get(element.name);if(element instanceof HTMLInputElement&&element.type==="checkbox"){element.checked=value!==null;}else if(element instanceof HTMLInputElement&&element.type==="file"){if(value instanceof File&&value.size){const transfer=new DataTransfer();transfer.items.add(value);element.files=transfer.files;}}else if(typeof value==="string")element.value=value;}}},[state]);
  function validate(event:React.SyntheticEvent<HTMLFormElement>) {
    const form=new FormData(event.currentTarget),data:Record<string,unknown>={};snapshot.current=form;
    for(const [key,value] of form){if(typeof value==="string")data[key]=value;}
    const localizedFields=kind==="settings"?["slogan","story","hero_description","hero_alt","founder_alt","training_title","training_body","training_alt","seo_title","seo_description","og_alt"]:kind==="menu"?["name","description"]:kind==="gallery"?["alt","caption"]:["review_text"];
    for(const field of localizedFields)data[field==="review_text"?"text":field]=Object.fromEntries(locales.map((locale)=>[locale,form.get(`${field}_${locale}`)??""]));
    if(kind==="settings"){
      const read=(prefix:string)=>Object.fromEntries(locales.map((locale)=>[locale,form.get(`${prefix}_${locale}`)??""]));
      data.training_details=Object.fromEntries(trainingFields.map((key)=>[key,read(`training_${key}`)]));
      data.blocks=Object.fromEntries(blockKeys.map((key)=>[key,{title:read(`block_${key}`),enabled:form.get(`block_${key}_enabled`)==="on",order:form.get(`block_${key}_order`)}]));
      data.page_seo=Object.fromEntries(seoPages.map((key)=>[key,{title:read(`seo_${key}_title`),description:read(`seo_${key}_description`)}]));
    }
    data.id=form.get("id")??undefined;data.image_path=form.get("image_path")??null;
    data.is_published=form.get("is_published")==="on";data.is_featured=form.get("is_featured")==="on";
    const schema={settings:settingsSchema,menu:menuItemSchema,gallery:gallerySchema,review:reviewSchema}[kind];
    const result=schema.safeParse(data),next:Record<string,string>={};
    if(!result.success)for(const issue of result.error.issues){const name=(issue.path[0]==="blocks"?["block",issue.path[1],...(issue.path[2]==="title"?issue.path.slice(3):issue.path.slice(2))]:issue.path[0]==="page_seo"?["seo",...issue.path.slice(1)]:issue.path).join("_").replace(/^text_/,"review_text_");next[name]=issue.message;}
    for(const [name,value] of form){if(value instanceof File&&value.size){const result=imageSchema.safeParse(value);if(!result.success)next[name]=result.error.issues[0].message;}}
    setErrors(next);
    if(Object.keys(next).length){event.preventDefault();const name=Object.keys(next)[0];event.currentTarget.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();}
  }
  return <ErrorContext.Provider value={errors}><form ref={ref} action={action} className="admin-form" encType="multipart/form-data" onInput={()=>{setDirty(true);}} onSubmit={validate} onChange={(event)=>{const element=event.target;if(!(element instanceof HTMLInputElement||element instanceof HTMLTextAreaElement||element instanceof HTMLSelectElement))return;setErrors((current)=>{return Object.fromEntries(Object.entries(current).filter(([name])=>name!==element.name));});}}>{children}{Object.keys(errors).length>0&&<div className="form-status error" role="alert">{Object.entries(errors).map(([name,message])=><p key={name}><a href={`#field-${name}`}>{name}: {message}</a></p>)}</div>}{dirty&&<p className="text-sm text-body-muted">Есть несохранённые изменения</p>}<PendingProgress/></form></ErrorContext.Provider>;
}

function PendingProgress(){const{pending}=useFormStatus();return pending?<div role="status"><progress aria-label="Сохранение на сервере"/><p>Сохранение и загрузка файлов… Не закрывайте страницу.</p></div>:null;}

export function ImageUpload({name,path}:{name:string;path?:string|null}){
  const[preview,setPreview]=useState<string|null>(null),[error,setError]=useState("");
  useEffect(()=>()=>{if(preview)URL.revokeObjectURL(preview);},[preview]);
  return <label className="field"><span>Фото · JPEG, PNG или WebP, до 4 МБ</span>{path&&<small>Текущий файл: {path}</small>}<input id={`field-${name}`} name={name} type="file" accept="image/jpeg,image/png,image/webp" aria-describedby={error?`${name}-error`:undefined} aria-invalid={Boolean(error)} onChange={(event)=>{const file=event.target.files?.[0];setError("");setPreview(null);if(!file)return;const result=imageSchema.safeParse(file);if(!result.success){setError(result.error.issues[0].message);event.target.value="";return;}setPreview(URL.createObjectURL(file));}}/>{error&&<span id={`${name}-error`} role="alert">{error}</span>}{preview&&<div className="upload-preview" role="img" aria-label="Предпросмотр выбранного изображения" style={{backgroundImage:`url("${preview}")`}}/>}</label>;
}
