import Link from "next/link";
import { AdminShell } from "@/components/admin/shell";
import { MenuItemForm } from "@/components/admin/forms";
import { requireAdmin } from "@/lib/supabase/auth";
export const dynamic="force-dynamic";
export default async function NewItemPage(){const {user}=await requireAdmin();return <AdminShell email={user.email??"admin"}><Link className="text-link" href="/admin">← Назад</Link><h1 className="admin-title mt-6">Новая позиция</h1><MenuItemForm/></AdminShell>}
