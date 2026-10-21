create or replace function public.move_content(table_name text,target_id uuid,direction integer)
returns void language plpgsql security invoker set search_path='' as $$
declare current_order integer; other_id uuid; other_order integer;
begin
 if not public.is_admin() then raise exception 'Access denied'; end if;
 if table_name not in ('menu_items','gallery_items','reviews') or direction not in (-1,1) then raise exception 'Invalid input'; end if;
 perform pg_advisory_xact_lock(7210414);
 execute format('with ranked as (select id,row_number() over(order by sort_order,created_at,id)-1 as position from public.%I) update public.%I t set sort_order=ranked.position from ranked where t.id=ranked.id',table_name,table_name);
 execute format('select sort_order from public.%I where id=$1',table_name) into current_order using target_id;
 if current_order is null then raise exception 'Record not found'; end if;
 execute format('select id,sort_order from public.%I where sort_order=$1',table_name) into other_id,other_order using current_order+direction;
 if other_id is null then return; end if;
 execute format('update public.%I set sort_order=case when id=$1 then $2 else $3 end where id in ($1,$4)',table_name) using target_id,other_order,current_order,other_id;
end;
$$;
revoke all on function public.move_content(text,uuid,integer) from public;
grant execute on function public.move_content(text,uuid,integer) to authenticated;
