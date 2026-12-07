import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/constants/landing";
import { cn } from "@/lib/cn";
import { GetTheApps } from "./GetTheApps";

// Desktop only: a narrow column with the logo and the sections, like a docs site, and the two ways in at the bottom.
export function SideNav() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-55 flex-col justify-between bg-canvas p-6 lg:flex">
      <div className="flex flex-col gap-5">
        <Link href="/" aria-label="Basquet home" className="focus-ring self-start rounded-sm">
          <Logo size="sm" />
        </Link>
        <nav aria-label="Sections">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} className={cn("focus-ring block rounded-sm py-0.75 text-lead transition-colors hover:text-ink", i === 0 ? "text-ink" : "text-ink-2")}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <GetTheApps where="side" stacked />
    </aside>
  );
}
