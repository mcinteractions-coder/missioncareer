// Supabase-backed content store. Images are stored as base64 data URLs in the `image` column.
import { supabase } from "@/integrations/supabase/client";
import { BLOG_IMAGE_VARIANTS } from "@/data/blog-images";

export type PostKind = "blog" | "success" | "festival" | "review" | "admit";

export interface Post {
  id: string;
  kind: PostKind;
  title: string;
  text: string;
  image?: string | null;
  active?: boolean;
  created_at: string;
  university?: string | null;
  course?: string | null;
  destination?: string | null;
  flag_code?: string | null;
  prev_course?: string | null;
  prev_college?: string | null;
  gender?: string | null;
  sort_order?: number | null;
  rating?: number | null;
}


export async function fetchPosts(kind?: PostKind): Promise<Post[]> {
  let q = supabase.from("posts").select("*").eq("active", true).order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  if (kind) q = q.eq("kind", kind);
  const { data, error } = await q;
  if (error) {
    console.error("fetchPosts", error);
    return [];
  }
  return (data ?? []) as Post[];
}

// Large embedded images can exceed the data API's response limit when all blog
// rows are selected together. Load lightweight cards first, then each image.
export const POST_PREVIEW_COLUMNS = "id,kind,title,text,active,created_at,university,course,destination,flag_code,prev_course,prev_college,gender,sort_order,rating";

export async function fetchPostPreviews(kind: PostKind): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select(POST_PREVIEW_COLUMNS)
    .eq("kind", kind)
    .eq("active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) {
    console.error("fetchPostPreviews", error);
    return [];
  }
  return (data ?? []) as Post[];
}

export async function fetchPostImage(id: string): Promise<string | null> {
  // Optimised CDN copies replace the multi-megabyte embedded originals.
  const optimised = BLOG_IMAGE_VARIANTS[id];
  if (optimised) {
    const { data, error } = await supabase.from("posts").select("id").eq("id", id).eq("active", true).maybeSingle();
    return !error && data ? optimised.large : null;
  }
  const { data, error } = await supabase.from("posts").select("image").eq("id", id).eq("active", true).maybeSingle();
  if (error) {
    console.error("fetchPostImage", error);
    return null;
  }
  return data?.image ?? null;
}

export async function fetchPostById(id: string): Promise<Post | null> {
  const optimised = BLOG_IMAGE_VARIANTS[id];
  const columns = optimised ? POST_PREVIEW_COLUMNS : "*";
  const { data, error } = await supabase.from("posts").select(columns).eq("id", id).eq("active", true).maybeSingle();
  if (error) {
    console.error("fetchPostById", error);
    return null;
  }
  const post = (data as Post | null) ?? null;
  return post && optimised ? { ...post, image: optimised.large } : post;
}

export async function fetchActiveFestival(): Promise<Post | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("kind", "festival")
    .eq("active", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error("fetchActiveFestival", error);
    return null;
  }
  return (data as Post | null) ?? null;
}

export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
