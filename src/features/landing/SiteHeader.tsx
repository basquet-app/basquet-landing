import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { CtaLink } from "./CtaLink";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/70 backdrop-blur-xl">
      <div className="mx-auto flex h-18 w-full max-w-landing items-center justify-between gap-6 px-5 lg:h-23 lg:px-6">
        <Link href="/" aria-label="Basquet home" className="focus-ring rounded-sm">
          <Logo size="lg" />
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-9 text-body font-medium text-ink-2 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="focus-ring rounded-sm transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <CtaLink cta="nav_open_app" href={appUrl("/")} variant="tertiary" className="hidden sm:inline-flex">
            Open web app
          </CtaLink>
          <CtaLink cta="nav_start" href={appUrl("/sign-in")} size="sm" className="sm:h-12 sm:px-5 sm:text-body">
            Start with $5
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
