import React, { useEffect, useState } from "react";
import { ListTree } from "lucide-react";
import Navbar from "./navbar";

/**
 * @param {Object} props
 * @param {string} props.title - Page H1
 * @param {string} [props.updatedLabel] - e.g. "Last updated: 30 March 2026"
 * @param {{ id: string, heading: string, tocLabel?: string, paragraphs: string[] }[]} props.sections
 */
export default function LegalDocLayout({ title, updatedLabel, sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const prev = document.title;
    document.title = `${title} | CarCred`;
    return () => {
      document.title = prev;
    };
  }, [title]);

  useEffect(() => {
    const headings = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: [0, 0.1, 0.25] }
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white text-slate-800 pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:gap-16">
            <aside className="relative hidden min-h-0 lg:block">
              <div className="sticky top-24 z-10 pt-1 sm:top-28">
                <div className="rounded-2xl border border-slate-200/90 bg-linear-to-b from-slate-50/95 to-white p-1 shadow-[0_1px_3px_rgba(15,23,42,0.06)] ring-1 ring-slate-100">
                  <nav
                    className="max-h-[calc(100vh-8.5rem)] overflow-y-auto overscroll-contain rounded-[0.875rem] px-4 py-5"
                    aria-label="Table of contents"
                  >
                    <div className="flex items-center gap-2.5 border-b border-slate-200/80 pb-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#26B29A]/10 text-[#26B29A]">
                        <ListTree className="h-4 w-4" strokeWidth={2} aria-hidden />
                      </span>
                      <div>
                        <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                          On this page
                        </p>
                        <p className="mt-0.5 text-xs leading-tight text-slate-400">Jump to a section</p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-0.5 pr-1">
                      {sections.map((s) => {
                        const label = s.tocLabel ?? s.heading;
                        const isActive = activeId === s.id;
                        return (
                          <li key={s.id}>
                            <a
                              href={`#${s.id}`}
                              className={[
                                "relative block rounded-lg py-2 pl-3 pr-2 text-left text-[16px] leading-snug transition-colors",
                                "before:absolute before:left-0 before:top-1/2 before:h-[calc(100%-8px)] before:w-0.5 before:-translate-y-1/2 before:rounded-full before:transition-colors",
                                isActive
                                  ? "bg-[#26B29A]/8 font-semibold text-[#1a9080] before:bg-[#26B29A]"
                                  : "text-slate-600 before:bg-transparent hover:bg-slate-100/80 hover:text-slate-900",
                              ].join(" ")}
                            >
                              {label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>
              </div>
            </aside>

            <article className="min-w-0">
              <header className="mb-10 border-b border-slate-200 pb-8">
                <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {title}
                </h1>
                {updatedLabel ? (
                  <p className="mt-3 text-sm text-slate-500">{updatedLabel}</p>
                ) : null}
              </header>

              <div>
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 border-b border-slate-100 py-10 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <h2
                      data-h2-size="small"
                      className="font-heading text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                    >
                      {section.heading}
                    </h2>
                    <div className="mt-5 space-y-4">
                      {section.paragraphs.map((p, i) => (
                        <p key={i} className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
                          {p}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
