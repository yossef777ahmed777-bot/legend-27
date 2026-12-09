-- LEGEND 27: stop exposing the administrative question answer key to public clients.
-- Applied to Supabase project hd x y t u r y z f i i e r m d w l g i on 2026-12-09.

REVOKE ALL ON FUNCTION public.get_active_game_questions() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_active_game_questions() FROM anon;
REVOKE ALL ON FUNCTION public.get_active_game_questions() FROM authenticated;
