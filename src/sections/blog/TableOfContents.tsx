import type { Post } from "@/data/posts";

/** A sticky list on wide screens, a closed panel on small ones. */
export function TableOfContents({ headings }: { headings: Post["headings"] }) {
  const sections = headings.filter(({ level }) => level === 2);
  if (sections.length < 3) return null;

  const list = (
    <ol className="space-y-1">
      {sections.map(({ id, text }) => (
        <li key={id}>
          <a href={`#${id}`} className="block py-1.5 leading-snug text-white/80 transition-colors hover:text-lime">
            {text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="rounded-card border border-white/25 px-5 lg:hidden">
        <summary className="cursor-pointer py-4 font-bold">In this article</summary>
        <nav aria-label="In this article" className="pb-4">
          {list}
        </nav>
      </details>
      <nav aria-labelledby="contents-title" className="hidden lg:block">
        <p id="contents-title" className="mb-3 font-bold">
          In this article
        </p>
        {list}
      </nav>
    </>
  );
}
