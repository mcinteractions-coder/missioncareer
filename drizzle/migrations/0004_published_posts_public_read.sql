ALTER POLICY "Public can read posts" ON public.posts TO anon, authenticated USING (active IS TRUE);
GRANT SELECT ON public.posts TO anon, authenticated;
GRANT ALL ON public.posts TO service_role;