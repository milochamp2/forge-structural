-- Run once in a new Supabase project, using SQL Editor.
begin;
insert into storage.buckets(id,name,public,file_size_limit)
values ('forge-plans','forge-plans',false,52428800);
create table public.forge_enquiries (
 reference text primary key, details jsonb not null, created_at timestamptz default now()
);
create table public.forge_files (
 id uuid primary key, path text unique not null, original_name text not null,
 bytes bigint not null check(bytes between 1 and 52428800),
 enquiry text references public.forge_enquiries(reference), created_at timestamptz default now()
);
create table public.forge_limits (
 bucket text primary key, hits int not null, expires timestamptz not null
);
alter table public.forge_enquiries enable row level security;
alter table public.forge_files enable row level security;
alter table public.forge_limits enable row level security;
revoke all on public.forge_enquiries,public.forge_files,public.forge_limits from public,anon,authenticated;
grant select,insert,update,delete on public.forge_enquiries,public.forge_files,public.forge_limits to service_role;

create function public.forge_limit(actor text,kind text) returns boolean
language plpgsql security invoker set search_path='' as $$
declare n int;
begin
 delete from public.forge_limits where expires <= now();
 insert into public.forge_limits as l values(actor||kind,1,now()+interval '1 hour')
 on conflict (bucket) do update set hits=l.hits+1 returning hits into n;
 return n <= case when kind='upload' then 50 else 10 end;
end $$;

create function public.forge_submit(details jsonb,ids uuid[],ref text) returns boolean
language plpgsql security definer set search_path='' as $$
declare n int;
begin
 if cardinality(ids)>5 then return false; end if;
 perform 1 from public.forge_files f join storage.objects o
 on o.bucket_id='forge-plans' and o.name=f.path
 where f.id=any(ids) and f.enquiry is null and (o.metadata->>'size')::bigint=f.bytes
 order by f.id for update of f;
 get diagnostics n=row_count;
 if n<>cardinality(ids) then return false; end if;
 insert into public.forge_enquiries(reference,details) values(ref,$1);
 update public.forge_files set enquiry=ref where id=any(ids);
 return true;
end $$;
revoke all on function public.forge_limit(text,text), public.forge_submit(jsonb,uuid[],text) from public,anon,authenticated;
grant execute on function public.forge_limit(text,text), public.forge_submit(jsonb,uuid[],text) to service_role;
commit;
