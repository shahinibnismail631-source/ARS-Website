import type { ReactNode } from "react";
import { PageIntro } from "@/sections/PageIntro";

export type LegalSection = { id?: string; title: string; text: string[]; after?: ReactNode };

/** Shared layout for the privacy policy and the terms. */
export function LegalPage({
  title,
  lead,
  path,
  updated,
  sections,
}: {
  title: string;
  lead: string;
  path: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageIntro title={title} lead={lead} breadcrumbs={[{ label: title, href: path }]} />
      <div className="section-space container-site">
        <div className="max-w-[70ch] space-y-12">
          <p className="text-white/75">Last updated: {updated}</p>
          {sections.map((section) => (
            <section key={section.title} id={section.id}>
              <h2 className="text-subheading">{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-lg wrap-anywhere text-white/85">
                  {paragraph}
                </p>
              ))}
              {section.after}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
