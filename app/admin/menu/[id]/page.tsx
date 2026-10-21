import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/shell";
import { MenuItemForm } from "@/components/admin/forms";
import { requireAdmin } from "@/lib/supabase/auth";
export const dynamic="force-dynamic";
export default async function EditItemPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const {supabase,user}=await requireAdmin();const {data:item,error}=await supabase.from("menu_items").select("*").eq("id",id).maybeSingle();if(error)throw new Error("Не удалось загрузить позицию.");if(!item)notFound();return <AdminShell email={user.email??"admin"}><Link className="text-link" href="/admin">← Назад</Link><h1 className="admin-title mt-6">Редактирование</h1><MenuItemForm item={item}/></AdminShell>}
