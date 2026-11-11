"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { track } from "@/lib/observability/analytics";

type CtaLinkProps = ComponentProps<typeof ButtonLink> & { cta: string };

// A button into the web app that records which call to action was used.
export function CtaLink({ cta, onClick, ...rest }: CtaLinkProps) {
  return (
    <ButtonLink
      {...rest}
      onClick={(e) => {
        track("landing_cta_clicked", { cta });
        onClick?.(e);
      }}
    />
  );
}
