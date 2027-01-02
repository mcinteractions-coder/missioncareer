import { useEffect, useRef, useState } from "react";
import { Newspaper } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { fetchPostImage, fetchPostPreviews, type Post } from "@/lib/content-store";
import { blogImageSrcSet } from "@/data/blog-images";
import { seoBySlugOrId, slugForPost } from "@/data/blog-seo";

// Some stored blog photos are several megabytes. Request them one at a time,
// only as cards approach the screen, so the database does not time out.
let imageQueue: Promise<void> = Promise.resolve();
function loadPostImage(id: string): Promise<string | null> {
  const request = imageQueue.then(() => fetchPostImage(id));
  imageQueue = request.then(() => undefined, () => undefined);
  return request;
}

function BlogCard({ post: p }: { post: Post }) {
  const [image, setImage] = useState<string | null>(null);
  const [nearScreen, setNearScreen] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") {
      setNearScreen(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setNearScreen(true);
      observer.disconnect();
    }, { rootMargin: "300px 0px" });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearScreen) return;
    let mounted = true;
    loadPostImage(p.id).then((src) => {
      if (mounted) setImage(src);
    }).catch(() => {
      // Keep the article readable and allow the queue to continue after a failed photo.
      if (mounted) setImage(null);
    });
    return () => { mounted = false; };
  }, [nearScreen, p.id]);

  return (
    <Link
      ref={cardRef}
      to="/blog/$id"
      params={{ id: slugForPost(p.id) }}
      className="block bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-soft transition hover:-translate-y-1"
    >
      <div className="h-40 md:h-48 bg-muted/20 overflow-hidden flex items-center justify-center">
        {image ? <img src={image} srcSet={blogImageSrcSet(p.id)} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" alt={seoBySlugOrId(p.id)?.imageAlt ?? p.title} title={seoBySlugOrId(p.id)?.imageTitle} className="w-full h-full object-cover" /> : <Newspaper aria-hidden="true" className="h-12 w-12 text-muted-foreground/40" />}
      </div>
      <div className="p-5 md:p-6">
        <p className="text-xs text-primary font-semibold mb-2">{new Date(p.created_at).toLocaleDateString()}</p>
        <p className="font-bold text-base md:text-lg text-foreground line-clamp-2">{p.title}</p>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-4 whitespace-pre-wrap">{p.text}</p>
        <p className="mt-3 text-sm font-semibold text-primary">Read about {p.title} →</p>
      </div>
    </Link>
  );
}

export function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    fetchPostPreviews("blog").then(setPosts);
  }, []);

  return (
    <section id="blog" className="py-12 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <span className="inline-block rounded-full bg-primary-soft px-4 py-1.5 text-xs md:text-sm font-semibold text-primary mb-3">From Our Blog</span>
          <h2 className="text-3xl md:text-5xl font-extrabold">
            Insights & <span className="text-gradient">Updates</span>
          </h2>
          <p className="mt-3 md:mt-4 text-sm md:text-base text-muted-foreground">Tips, news, and guidance to help you on your study abroad journey.</p>
        </div>

        {posts.length === 0 ? (
          <div className="max-w-2xl mx-auto bg-card rounded-2xl md:rounded-3xl shadow-card p-6 md:p-10 text-center">
            <Newspaper className="mx-auto h-10 w-10 md:h-12 md:w-12 text-primary mb-3 md:mb-4" />
            <p className="text-xl md:text-2xl font-bold text-foreground">New blog posts coming soon</p>
            <p className="mt-2 text-sm md:text-base text-muted-foreground">Stay tuned for expert articles on study abroad, scholarships, and visa tips.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {posts.map((p) => <BlogCard key={p.id} post={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
