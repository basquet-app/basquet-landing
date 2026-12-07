import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FOOTER_LINKS, LEGAL, LEGAL_LINKS } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { Footnotes } from "./Footnotes";

// `notes` adds the landing page's numbered small print; the legal pages have no numbers pointing to it.
export function SiteFooter({ notes }: { notes?: boolean }) {
  return (
    <footer className="mx-auto w-full max-w-305 px-5 lg:px-12.5">
      <div className="flex flex-col gap-7 border-t border-line pt-11 pb-7 lg:flex-row lg:gap-16 lg:pt-16 lg:pb-10">
        <div className="flex flex-col gap-3 lg:mr-auto">
          <Logo size="lg" />
          <p className="max-w-75 text-small text-ink-2">Baskets of tokenized stocks on Base, from $5. Buy them, share them or send them as gifts.</p>
        </div>
        <nav aria-label="Basquet">
          <h2 className="mb-3.5 text-small font-semibold">Product</h2>
          <ul className="grid grid-cols-2 gap-x-10 lg:grid-cols-1">
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href ?? appUrl(l.path)} {...(l.href ? { target: "_blank", rel: "noreferrer" } : {})} className="focus-ring rounded-sm text-control leading-7.5 text-ink-2 transition-colors hover:text-ink">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="mb-3.5 text-small font-semibold">Legal</h2>
          <ul className="flex flex-col">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="focus-ring rounded-sm text-control leading-7.5 text-ink-2 transition-colors hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="flex flex-col gap-4 border-t border-line pt-5 pb-10 text-caption text-ink-3 lg:pt-6 lg:pb-14">
        {notes ? <Footnotes /> : null}
        <div className="flex flex-col gap-2.5 text-ink-2 lg:flex-row lg:justify-between lg:gap-10">
          <span className="max-w-3xl">{LEGAL}</span>
          <span className="flex-none">© 2026 Basquet</span>
        </div>
      </div>
    </footer>
  );
}
