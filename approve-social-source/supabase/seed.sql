-- Demo data. Run only in a local Supabase project after creating an auth user.
do $$ declare v_user uuid; v_agency uuid:=gen_random_uuid(); v_client uuid:=gen_random_uuid(); v_post uuid:=gen_random_uuid(); begin
  select id into v_user from auth.users order by created_at limit 1;
  if v_user is null then raise notice 'Create a local auth user first; seed skipped.'; return; end if;
  insert into public.agencies(id,name,slug,brand_color,onboarding_completed) values(v_agency,'Apex Social','apex-social','#111111',true);
  insert into public.agency_members(agency_id,user_id,role) values(v_agency,v_user,'owner');
  insert into public.clients(id,agency_id,name,brand_color,contact_name,contact_email) values(v_client,v_agency,'North Studio','#2f3934','Lena Hoffmann','lena@northstudio.de');
  insert into public.posts(id,agency_id,client_id,title,platform,caption,publish_at,status,owner_user_id,first_sent_at,approval_token_hash)
  values(v_post,v_agency,v_client,'Sommerkollektion – Launch','instagram_feed','Sonne auf der Haut, Leichtigkeit im Gepäck. Unsere neue Sommerkollektion ist da.','2026-07-15 18:30+02','sent_for_approval',v_user,now()-interval '2 days',encode(digest(gen_random_uuid()::text,'sha256'),'hex'));
  insert into public.subscriptions(agency_id,plan,status,trial_ends_at) values(v_agency,'agency','trialing',now()+interval '14 days');
end $$;
