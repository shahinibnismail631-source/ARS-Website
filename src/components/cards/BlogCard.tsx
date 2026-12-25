import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { PostMeta } from "@/components/ui/PostMeta";
import { postCategories, type Post } from "@/data/posts";
import { cn } from "@/lib/cn";

type Props = {
  post: Post;
  /** Match the page's outline. */
  headingLevel?: "h2" | "h3";
  /** Picture beside the text on wide screens, for the featured article. */
  wide?: boolean;
};

export function BlogCard({ post, headingLevel: Heading = "h3", wide = false }: Props) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className={cn("group flex h-full flex-col", wide && "lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14")}
      >
        <Media
          src={post.cover}
          alt=""
          sizes={wide ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"}
          aspect="aspect-video"
          priority={wide}
          className="transition-colors duration-300 group-hover:border-purple"
        />
        <div className={cn("flex grow flex-col items-start", wide ? "mt-6 lg:mt-0" : "mt-5")}>
          <p className="text-sm font-bold">
            {post.draft && <span className="mr-2 rounded-sm bg-white px-2 py-0.5 text-black">Draft</span>}
            {postCategories(post)[0].label}
          </p>
          <Heading
            className={cn("mt-2 transition-colors group-hover:text-lime", wide ? "text-heading" : "text-subheading")}
          >
            {post.title}
          </Heading>
          <p className={cn("mt-3 text-white/80", wide && "max-w-[50ch] text-lead")}>{post.excerpt}</p>
          <PostMeta post={post} className="mt-4" />
          <span className="mt-auto pt-5">
            <span className="inline-flex items-center gap-2 font-bold text-lime underline decoration-lime/40 underline-offset-8 transition-colors group-hover:decoration-lime">
              {post.draft ? "Preview Outline" : "Read Article"}
              <ArrowRight
                aria-hidden
                className="size-5 transition-transform duration-300 ease-rise group-hover:translate-x-1"
              />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
