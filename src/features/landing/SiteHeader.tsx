import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/constants/landing";
import { appUrl } from "@/lib/app-url";
import { CtaLink } from "./CtaLink";

// Logo, the sections as one frosted pill in the middle, and the way into the app on the right.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-canvas/70 backdrop-blur-xl">
      <div className="grid h-18 w-full grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-6 lg:h-22 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link href="/" aria-label="Basquet home" className="focus-ring justify-self-start rounded-sm">
          <Logo size="lg" />
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-1 rounded-full bg-glass-2 p-1 shadow-hairline lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="focus-ring flex h-9 items-center rounded-full px-4 text-small font-medium text-ink-2 transition-colors hover:bg-glass-2 hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <CtaLink cta="nav_open_app" href={appUrl("/")} variant="secondary" size="sm" className="justify-self-end sm:h-11 sm:px-5 sm:text-control">
          Open web app
        </CtaLink>
      </div>
    </header>
  );
}
