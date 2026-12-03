import Image from "next/image";
import Link from "next/link";
import { formatDate, postImage, type BlogPost } from "@/lib/blog";

/** Blog post teaser: image, date, title and excerpt. */
export function PostCard({ post }: { post: BlogPost }) {
  const img = postImage(post);
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-sand">
        <Image
          src={img.src}
          alt=""
          fill
          sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
      </span>
      <time dateTime={post.date} className="mt-5 font-mono text-xs uppercase tracking-[0.08em] text-muted">
        {formatDate(post.date)}
      </time>
      <h3 className="mt-2 text-balance text-xl font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-red">
        {post.title}
      </h3>
      <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
    </Link>
  );
}
