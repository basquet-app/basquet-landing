import type { ReactNode } from "react";
import { Backdrop } from "@/components/brand/Backdrop";
import { SiteFooter } from "@/features/landing/SiteFooter";
import { SiteHeader } from "@/features/landing/SiteHeader";

export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] };

type LegalPageProps = { title: string; updated: string; intro: ReactNode; sections: LegalSection[] };

// Shared layout for the Privacy policy, Terms and account deletion pages: plain, readable prose.
export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <Backdrop className="-z-10" />
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-12 lg:px-6 lg:py-20">
        <h1 className="text-headline-sm lg:text-headline">{title}</h1>
        <p className="mt-3 text-small text-ink-3">Last updated {updated}</p>
        <div className="mt-6 text-lead text-ink-2">{intro}</div>
        {sections.map((s) => (
          <section key={s.title} className="mt-10 flex flex-col gap-3">
            <h2 className="text-title text-ink">{s.title}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="text-body text-ink-2">{p}</p>
            ))}
            {s.items ? (
              <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-ink-2 marker:text-ink-3">
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}
