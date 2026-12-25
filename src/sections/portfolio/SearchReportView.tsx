import { Reveal } from "@/components/motion/Reveal";
import type { SearchReport } from "@/data/projects";
import { cn } from "@/lib/cn";

const number = new Intl.NumberFormat("en-GB");

/** Search figures in the site's own style. The bars are a real table, so every value can be read. */
export function SearchReportView({ report }: { report: SearchReport }) {
  const total = report.channels.reduce((sum, { sessions }) => sum + sessions, 0);
  const max = Math.max(...report.channels.map(({ sessions }) => sessions));
  return (
    <>
      <section className="container-site pt-(--section)">
        <h2 className="text-heading">Six months in numbers</h2>
        <p className="mt-3 text-white/75">{report.period}. Rounded as shown in Google&apos;s reports.</p>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {report.figures.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-t border-white/25 pt-5">
              <dt className="mt-1 max-w-[18ch] text-white/80">{label}</dt>
              <dd className="text-title">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-site grid gap-14 pt-(--section) lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="text-heading">Where visits came from</h2>
          <table className="mt-8 w-full text-left">
            <caption className="sr-only">Sessions by source, {report.period}</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Source</th>
                <th scope="col">Sessions</th>
              </tr>
            </thead>
            <tbody>
              {report.channels.map(({ name, sessions, highlight }) => (
                <tr key={name}>
                  <th scope="row" className={cn("w-36 py-2 pr-4 align-middle", highlight ? "font-bold" : "font-normal text-white/80")}>
                    {name}
                  </th>
                  <td className="py-2">
                    <span className="flex items-center gap-3">
                      <span className="flex-1">
                        <span
                          aria-hidden
                          style={{ width: `${(sessions / max) * 100}%` }}
                          className={cn("block h-5 min-w-0.5 rounded-r-sm", highlight ? "bg-lime" : "bg-purple")}
                        />
                      </span>
                      <span className="w-24 text-right tabular-nums">
                        {number.format(sessions)}
                        <span className="text-white/70"> ({Math.round((sessions / total) * 100) || "<1"}%)</span>
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal>
          <h2 className="text-heading">What people searched for</h2>
          <table className="mt-8 w-full text-left">
            <caption className="sr-only">Selected Google searches, {report.period}</caption>
            <thead className="text-sm text-white/70">
              <tr className="border-b border-white/25">
                <th scope="col" className="py-3 pr-3 font-normal">Search</th>
                <th scope="col" className="py-3 pr-3 text-right font-normal">Clicks</th>
                <th scope="col" className="py-3 text-right font-normal">Impressions</th>
              </tr>
            </thead>
            <tbody>
              {report.queries.map(({ query, clicks, impressions }) => (
                <tr key={query} className="border-b border-white/15">
                  <th scope="row" className="py-3.5 pr-3 font-bold">{query}</th>
                  <td className="py-3.5 pr-3 text-right tabular-nums">{clicks}</td>
                  <td className="py-3.5 text-right tabular-nums">{number.format(impressions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-white/70">Selected searches. Those containing the shop&apos;s name are left out.</p>
        </Reveal>
      </section>

      <section className="container-site grid gap-8 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="text-heading">What the data shows</h2>
        <ul className="border-b border-white/20">
          {report.notes.map((note) => (
            <li key={note} className="max-w-[70ch] border-t border-white/20 py-5 text-lead text-white/85">
              {note}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
