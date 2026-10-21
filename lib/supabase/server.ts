import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "@/lib/supabase/env";
import type { Database } from "@/types/database";
export async function createServerSupabaseClient(){const config=getSupabaseConfig();if(!config)return null;const store=await cookies();return createServerClient<Database>(config.url,config.key,{cookies:{getAll(){return store.getAll()},setAll(values){try{values.forEach(({name,value,options})=>store.set(name,value,options))}catch{return}}}})}
