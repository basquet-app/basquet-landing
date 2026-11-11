import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// The app's full-width bottom button, drawn (it's part of a picture, so not pressable).
export function PhoneButton({ children, tone = "lime" }: { children: ReactNode; tone?: "lime" | "paper" }) {
  return (
    <span className={cn("flex h-12 w-full items-center justify-center gap-2 rounded-full text-body font-semibold", tone === "lime" ? "bg-lime text-on-lime" : "bg-paper text-on-paper")}>
      {children}
    </span>
  );
}
