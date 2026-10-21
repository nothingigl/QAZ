"use server";

import { optimizeUpload } from "@/lib/media";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { locales } from "@/lib/content";
import { trainingFields,blockKeys,seoPages,gallerySchema, imageSchema, menuItemSchema, reviewSchema, settingsSchema } from "@/lib/schemas";
import { requireAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface ActionState { ok: boolean; message: string }
type AdminClient = Awaited<ReturnType<typeof requireAdmin>>["supabase"];
const fail = (message: string): ActionState => ({ ok: false, message });
const text = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
};
const localized = (form: FormData, prefix: string) => Object.fromEntries(locales.map((locale) => [locale, text(form, `${prefix}_${locale}`)])) as Record<(typeof locales)[number], string>;

async function validSignature(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (file.type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (file.type === "image/png") return [0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a].every((value,index)=>bytes[index]===value);
  return file.type === "image/webp" && String.fromCharCode(...bytes.slice(0,4)) === "RIFF" && String.fromCharCode(...bytes.slice(8,12)) === "WEBP";
}

async function uploadImage(supabase: AdminClient, file: FormDataEntryValue | null, folder: "menu"|"gallery"|"site") {
  if (!(file instanceof File) || file.size === 0) return { path: null as string|null };
  const checked = imageSchema.safeParse(file);
  if (!checked.success || !(await validSignature(file))) return { path: null, error: checked.error?.issues[0]?.message ?? "Содержимое файла не соответствует формату изображения." };
  let optimized:Buffer;
  try{optimized=await optimizeUpload(file);}catch{return {path:null,error:"Не удалось прочитать изображение. Выберите исправный JPEG, PNG или WebP до 32 мегапикселей."};}
  const path = `${folder}/${randomUUID()}.webp`;
  const { error } = await supabase.storage.from("menu-images").upload(path,optimized,{contentType:"image/webp",upsert:false});
  return error ? { path:null,error:"Не удалось загрузить изображение." } : { path };
}

async function removeImages(supabase: AdminClient, paths: (string|null|undefined)[]) {
  const unique = [...new Set(paths.filter((path):path is string=>Boolean(path)))];
  for (const path of unique) {
    if (!/^(menu|gallery|site)\/[0-9a-f-]+\.(jpg|png|webp)$/.test(path)) continue;
    const [menu, gallery, settings] = await Promise.all([
      supabase.from("menu_items").select("id").eq("image_path", path).limit(1),
      supabase.from("gallery_items").select("id").eq("image_path", path).limit(1),
      supabase.from("site_settings").select("id").or(`hero_image_path.eq.${path},founder_image_path.eq.${path},training_image_path.eq.${path},og_image_path.eq.${path}`).limit(1),
    ]);
    if ([menu,gallery,settings].some((result)=>result.error ?? result.data?.length)) continue;
    await supabase.storage.from("menu-images").remove([path]);
  }
}

export async function loginAction(_:ActionState,form:FormData):Promise<ActionState>{
  const supabase=await createServerSupabaseClient();
  if(!supabase)return fail("Supabase не настроен. Проверьте .env.local.");
  const email=text(form,"email").trim(),password=text(form,"password");
  if(!email||!password)return fail("Введите email и пароль.");
  const {error}=await supabase.auth.signInWithPassword({email,password});
  if(error)return fail("Не удалось войти. Проверьте данные доступа.");
  const {data:{user}}=await supabase.auth.getUser();
  if(!user)return fail("Сессия не создана.");
  const {data:allowed}=await supabase.from("admin_users").select("user_id").eq("user_id",user.id).maybeSingle();
  if(!allowed){await supabase.auth.signOut();return fail("Этот пользователь не добавлен в список администраторов.");}
  redirect("/admin");
}

export async function logoutAction(){const supabase=await createServerSupabaseClient();if(supabase)await supabase.auth.signOut();redirect("/admin/login");}

export async function saveSettingsAction(_:ActionState,form:FormData):Promise<ActionState>{
  try{
    const {supabase}=await requireAdmin();
    const parsed=settingsSchema.safeParse({
      training_details:Object.fromEntries(trainingFields.map((key)=>[key,localized(form,`training_${key}`)])),og_alt:localized(form,"og_alt"),
      blocks:Object.fromEntries(blockKeys.map((key)=>[key,{title:localized(form,`block_${key}`),enabled:form.get(`block_${key}_enabled`)==="on",order:form.get(`block_${key}_order`)}])),
      page_seo:Object.fromEntries(seoPages.map((key)=>[key,{title:localized(form,`seo_${key}_title`),description:localized(form,`seo_${key}_description`)}])),latitude:form.get("latitude"),longitude:form.get("longitude"),
      address:form.get("address"),hours:form.get("hours"),phone:form.get("phone"),whatsapp:form.get("whatsapp"),map_url:form.get("map_url"),instagram_url:form.get("instagram_url"),founder_instagram_url:form.get("founder_instagram_url"),
      slogan:localized(form,"slogan"),story:localized(form,"story"),hero_description:localized(form,"hero_description"),hero_alt:localized(form,"hero_alt"),founder_alt:localized(form,"founder_alt"),training_title:localized(form,"training_title"),training_body:localized(form,"training_body"),training_alt:localized(form,"training_alt"),seo_title:localized(form,"seo_title"),seo_description:localized(form,"seo_description"),
    });
    if(!parsed.success)return fail(parsed.error.issues[0]?.message??"Проверьте поля.");
    const fields=["hero","founder","training","og"] as const;
    const {data:existing,error:readError}=await supabase.from("site_settings").select("*").eq("id",1).single();if(readError)return fail("Не удалось прочитать настройки.");
    const current=Object.fromEntries(fields.map((field)=>[field,existing[`${field}_image_path`]])) as Record<typeof fields[number],string|null>;
    for(const field of fields){if(form.get(`${field}_remove`)!=="on"&&(current[field]||(form.get(`${field}_image`) instanceof File && (form.get(`${field}_image`) as File).size>0))&&!parsed.data[`${field}_alt`].ru)return fail("Добавьте русский alt-текст для фотографии.");}
    const uploaded:Partial<Record<typeof fields[number],string>>={};
    for(const field of fields){const result=await uploadImage(supabase,form.get(`${field}_image`),"site");if(result.error){await removeImages(supabase,Object.values(uploaded));return fail(result.error);}if(result.path)uploaded[field]=result.path;}
    const {error}=await supabase.from("site_settings").update({...parsed.data,og_image_path:uploaded.og??(form.get("og_remove")==="on"?null:current.og),hero_image_path:uploaded.hero??(form.get("hero_remove")==="on"?null:current.hero),founder_image_path:uploaded.founder??(form.get("founder_remove")==="on"?null:current.founder),training_image_path:uploaded.training??(form.get("training_remove")==="on"?null:current.training),updated_at:new Date().toISOString()}).eq("id",1);
    if(error){await removeImages(supabase,Object.values(uploaded));return fail("Не удалось сохранить настройки.");}
    await removeImages(supabase,fields.filter((field)=>Boolean(uploaded[field])||form.get(`${field}_remove`)==="on").map((field)=>current[field]));
    revalidatePath("/","layout");return{ok:true,message:"Настройки сохранены."};
  }catch(error){return fail(error instanceof Error?error.message:"Ошибка сохранения.");}
}

export async function saveMenuItemAction(_:ActionState,form:FormData):Promise<ActionState>{
  try{
    const {supabase}=await requireAdmin();const requestedId=text(form,"id");const {data:existing,error:readError}=requestedId?await supabase.from("menu_items").select("image_path").eq("id",requestedId).single():{data:null,error:null};if(readError)return fail("Позиция не найдена.");const previous=existing?.image_path??null;
    const parsed=menuItemSchema.safeParse({id:text(form,"id")||undefined,name:localized(form,"name"),description:localized(form,"description"),price:form.get("price"),category:form.get("category"),image_path:previous,is_featured:form.get("is_featured")==="on",is_published:form.get("is_published")==="on",sort_order:form.get("sort_order")});
    if(!parsed.success)return fail(parsed.error.issues[0]?.message??"Проверьте поля.");
    const upload=await uploadImage(supabase,form.get("image"),"menu");if(upload.error)return fail(upload.error);
    const {id,...values}=parsed.data;values.image_path=upload.path??previous;
    const result=id?await supabase.from("menu_items").update({...values,updated_at:new Date().toISOString()}).eq("id",id):await supabase.from("menu_items").insert(values);
    if(result.error){await removeImages(supabase,[upload.path]);return fail("Не удалось сохранить позицию.");}
    if(upload.path)await removeImages(supabase,[previous]);revalidatePath("/","layout");return{ok:true,message:"Позиция сохранена."};
  }catch(error){return fail(error instanceof Error?error.message:"Ошибка сохранения.");}
}

export async function deleteMenuItemAction(form:FormData){const {supabase}=await requireAdmin();const id=text(form,"id");const {data}=await supabase.from("menu_items").select("image_path").eq("id",id).maybeSingle();const {error}=await supabase.from("menu_items").delete().eq("id",id);if(error)throw new Error("Не удалось удалить позицию.");await removeImages(supabase,[data?.image_path]);revalidatePath("/","layout");redirect("/admin#drinks");}

export async function saveGalleryAction(_:ActionState,form:FormData):Promise<ActionState>{
  try{const {supabase}=await requireAdmin();const requestedId=text(form,"id");const {data:existing,error:readError}=requestedId?await supabase.from("gallery_items").select("image_path").eq("id",requestedId).single():{data:null,error:null};if(readError)return fail("Изображение не найдено.");const previous=existing?.image_path??null;const parsed=gallerySchema.safeParse({id:text(form,"id")||undefined,alt:localized(form,"alt"),caption:localized(form,"caption"),image_path:previous,is_published:form.get("is_published")==="on",sort_order:form.get("sort_order")});if(!parsed.success)return fail(parsed.error.issues[0]?.message??"Проверьте поля галереи.");const upload=await uploadImage(supabase,form.get("image"),"gallery");if(upload.error)return fail(upload.error);const path=upload.path??previous;if(!path)return fail("Добавьте изображение галереи.");const {id,...values}=parsed.data;const result=id?await supabase.from("gallery_items").update({...values,image_path:path}).eq("id",id):await supabase.from("gallery_items").insert({...values,image_path:path});if(result.error){await removeImages(supabase,[upload.path]);return fail("Не удалось сохранить изображение.");}if(upload.path)await removeImages(supabase,[previous]);revalidatePath("/","layout");return{ok:true,message:"Галерея сохранена."};}catch(error){return fail(error instanceof Error?error.message:"Ошибка сохранения.");}
}

export async function deleteGalleryAction(form:FormData){const {supabase}=await requireAdmin();const id=text(form,"id");const {data}=await supabase.from("gallery_items").select("image_path").eq("id",id).maybeSingle();const {error}=await supabase.from("gallery_items").delete().eq("id",id);if(error)throw new Error("Не удалось удалить изображение.");await removeImages(supabase,[data?.image_path]);revalidatePath("/","layout");redirect("/admin#gallery");}

export async function saveReviewAction(_:ActionState,form:FormData):Promise<ActionState>{
  try{const {supabase}=await requireAdmin();const parsed=reviewSchema.safeParse({id:text(form,"id")||undefined,author:form.get("author"),text:localized(form,"review_text"),source:form.get("source"),source_url:form.get("source_url"),reviewed_on:form.get("reviewed_on"),rating:form.get("rating"),is_published:form.get("is_published")==="on",sort_order:form.get("sort_order")});if(!parsed.success)return fail(parsed.error.issues[0]?.message??"Проверьте поля отзыва.");const {id,...values}=parsed.data;const result=id?await supabase.from("reviews").update(values).eq("id",id):await supabase.from("reviews").insert(values);if(result.error)return fail("Не удалось сохранить отзыв.");revalidatePath("/","layout");return{ok:true,message:"Отзыв сохранён."};}catch(error){return fail(error instanceof Error?error.message:"Ошибка сохранения.");}
}

export async function deleteReviewAction(form:FormData){const {supabase}=await requireAdmin();const {error}=await supabase.from("reviews").delete().eq("id",text(form,"id"));if(error)throw new Error("Не удалось удалить отзыв.");revalidatePath("/","layout");redirect("/admin#reviews");}

export async function reorderAction(form:FormData){
 const {supabase}=await requireAdmin();const table=text(form,"table"),id=text(form,"id"),direction=Number(text(form,"direction"));
 if(!["menu_items","gallery_items","reviews"].includes(table)||![-1,1].includes(direction)||!/^[0-9a-f-]{36}$/.test(id))throw new Error("Неверные параметры порядка.");
 const {error}=await supabase.rpc("move_content",{table_name:table,target_id:id,direction});if(error)throw new Error("Не удалось изменить порядок.");revalidatePath("/","layout");
}
