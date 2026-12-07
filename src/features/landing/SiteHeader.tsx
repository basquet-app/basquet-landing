import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { appUrl } from "@/lib/app-url";
import { cn } from "@/lib/cn";
import { CtaLink } from "./CtaLink";

// The logo and the way into the app, on a frosted bar; the landing hides it on desktop, where the side menu takes over.
export function SiteHeader({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-20 border-b border-line bg-canvas/80 backdrop-blur-xl", className)}>
      <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-6 lg:h-18 lg:px-10">
        <Link href="/" aria-label="Basquet home" className="focus-ring rounded-sm">
          <Logo size="md" />
        </Link>
        <CtaLink cta="nav_open_app" href={appUrl("/")} variant="secondary" size="sm">
          Open web app
        </CtaLink>
      </div>
    </header>
  );
}
