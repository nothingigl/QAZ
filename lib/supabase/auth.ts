import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
export class AdminConfigurationError extends Error{}
export async function requireAdmin(){const supabase=await createServerSupabaseClient();if(!supabase)throw new AdminConfigurationError("Supabase не настроен. Добавьте переменные окружения из .env.example.");const {data:{user},error}=await supabase.auth.getUser();if(error||!user)redirect("/admin/login");const {data:allowed,error:adminError}=await supabase.from("admin_users").select("user_id").eq("user_id",user.id).maybeSingle();if(adminError)throw new Error("Не удалось проверить права администратора.");if(!allowed)await supabase.auth.signOut();if(!allowed)redirect("/admin/login?error=not-allowed");return {supabase,user}}
