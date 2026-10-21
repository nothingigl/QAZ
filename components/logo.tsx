import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/types/database";
export function Logo({locale,dark=false}:{locale:Locale;dark?:boolean}){return <Link href={`/${locale}`} className="flex items-center gap-3" aria-label="QAZBEK’S COFFEE — главная"><Image src="/logo.jpg" alt="" width={52} height={52} priority className="h-11 w-11 rounded-full object-cover"/><span className={`text-sm font-extrabold tracking-[.17em] ${dark?"text-warm-white":"text-espresso"}`}>QAZBEK’S<br/><span className="text-[10px] tracking-[.42em]">COFFEE</span></span></Link>}
