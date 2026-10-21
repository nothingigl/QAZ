import Link from "next/link";
import { LoginForm } from "@/components/admin/forms";
import { SetupNotice } from "@/components/admin/setup-notice";
import { getSupabaseConfig } from "@/lib/supabase/env";
export const dynamic="force-dynamic";
export default async function LoginPage({searchParams}:{searchParams:Promise<{error?:string}>}){if(!getSupabaseConfig())return <SetupNotice/>;const {error}=await searchParams;return <main className="grid min-h-screen place-items-center bg-espresso px-5 py-16 text-espresso"><section className="w-full max-w-md rounded-2xl bg-cream p-8 md:p-10"><p className="eyebrow">Закрытая зона</p><h1 className="mt-5 text-4xl font-bold">Вход администратора</h1><p className="mt-3 text-body-muted">Публичной регистрации нет. Доступ выдаётся только через таблицу разрешённых администраторов.</p>{error==="not-allowed"&&<p className="form-status error mt-5">Пользователь не добавлен в список администраторов.</p>}<LoginForm/><Link href="/ru" className="mt-6 inline-block text-sm underline underline-offset-4">Вернуться на сайт</Link></section></main>}
