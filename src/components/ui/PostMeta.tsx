import { author } from "@/data/blog";
import type { Post } from "@/data/posts";
import { cn } from "@/lib/cn";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

const PostDate = ({ date }: { date: string }) => (
  <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
);

/** Author, dates and reading time. */
export function PostMeta({ post, className, linked }: { post: Post; className?: string; linked?: boolean }) {
  return (
    <p className={cn("flex flex-wrap gap-x-4 gap-y-1 text-white/70", !linked && "text-sm", className)}>
      {linked ? (
        <a href={author.href} rel="author" className="font-bold text-white underline decoration-lime underline-offset-4">
          {author.name}
        </a>
      ) : (
        <span>{author.name}</span>
      )}
      {post.publishedAt ? <PostDate date={post.publishedAt} /> : <span>Not published</span>}
      {linked && post.updatedAt && (
        <span>
          Updated <PostDate date={post.updatedAt} />
        </span>
      )}
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}
