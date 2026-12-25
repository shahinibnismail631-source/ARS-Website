import { Children, isValidElement, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "@/lib/slugify";

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child),
    )
    .join("");

const linkStyle = "font-bold underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime";

/** How each piece of an article looks. Raw HTML in an article is ignored. */
const components: Components = {
  h2: ({ children }) => (
    <h2 id={slugify(textOf(children))} className="pt-10 text-heading text-white first:pt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 id={slugify(textOf(children))} className="pt-4 text-subheading text-white">
      {children}
    </h3>
  ),
  p: ({ node, children }) => {
    // A picture on its own line becomes a figure, which cannot sit inside a paragraph.
    const only = node?.children.length === 1 ? node.children[0] : null;
    return only?.type === "element" && only.tagName === "img" ? <>{children}</> : <p>{children}</p>;
  },
  img: ({ src, alt, title }) => (
    <figure className="py-4">
      <Image
        src={String(src)}
        alt={alt ?? ""}
        width={1600}
        height={900}
        sizes="(min-width: 64rem) 48rem, 100vw"
        className="h-auto w-full rounded-card border border-white/15"
      />
      {title && <figcaption className="mt-3 text-base text-white/70">{title}</figcaption>}
    </figure>
  ),
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} className={linkStyle}>
        {children}
      </Link>
    ) : (
      <a href={href} rel="noopener" className={linkStyle}>
        {children}
      </a>
    ),
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6 marker:text-lime">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-3 pl-7 marker:font-bold marker:text-lime">{children}</ol>,
  strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
  blockquote: ({ children }) => (
    <aside className="rounded-card bg-purple/30 px-6 py-5 text-white">{children}</aside>
  ),
  code: ({ children }) => (
    <code className="rounded-sm bg-white/15 px-1.5 py-0.5 text-[0.9em] wrap-anywhere text-white">{children}</code>
  ),
  pre: ({ children }) => (
    <pre tabIndex={0} className="overflow-x-auto rounded-card border border-white/20 p-5 text-base">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div tabIndex={0} role="region" aria-label="Table" className="overflow-x-auto py-2">
      <table className="w-full min-w-[34rem] text-left text-base leading-normal">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b-2 border-purple py-3 pr-5 font-bold text-white">{children}</th>,
  td: ({ children }) => (
    <td className="border-b border-white/20 py-3 pr-5 align-top first:font-bold first:text-white">{children}</td>
  ),
};

export function ArticleBody({ body }: { body: string }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-white/85">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {body}
      </Markdown>
    </div>
  );
}
