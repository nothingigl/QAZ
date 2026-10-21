import Link from "next/link";
import { logoutAction } from "@/lib/actions";
export function AdminShell({children,email}:{children:React.ReactNode;email:string}){return <div className="admin-shell"><aside className="admin-sidebar"><Link href="/admin" className="admin-brand">Q. <span>ADMIN</span></Link><nav><a href="#content">Контент</a><a href="#drinks">Напитки</a><a href="#gallery">Галерея</a><a href="#reviews">Отзывы</a></nav><div><small>{email}</small><form action={logoutAction}><button>Выйти →</button></form></div></aside><main className="admin-main">{children}</main></div>}
