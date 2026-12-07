import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { GetTheApps } from "./GetTheApps";
import { SectionLinks } from "./SectionLinks";

// Desktop only: a narrow column with the logo and the sections, like a docs site, and the two ways in at the bottom.
export function SideNav() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-55 flex-col justify-between bg-canvas p-6 lg:flex">
      <div className="flex flex-col gap-5">
        <Link href="/" aria-label="Basquet home" className="focus-ring self-start rounded-sm">
          <Logo size="sm" />
        </Link>
        <nav aria-label="Sections">
          <SectionLinks />
        </nav>
      </div>
      <GetTheApps where="side" stacked />
    </aside>
  );
}
