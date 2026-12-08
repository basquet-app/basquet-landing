import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

const Soft = ({ children }: { children: ReactNode }) => (
  <g fill="currentColor" opacity="0.28" stroke="none">
    {children}
  </g>
);

// The app's duotone shapes (basquet-web glyphs): a soft fill under the outline.
export const GLYPHS: Partial<Record<IconName, ReactNode>> = {
  zap: (
    <>
      <Soft>
        <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
      </Soft>
      <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
    </>
  ),
  sun: (
    <>
      <Soft>
        <circle cx="12" cy="12" r="4" />
      </Soft>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </>
  ),
  shield: (
    <>
      <Soft>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />
      </Soft>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6zM9 12l2.2 2.2L15.5 10" />
    </>
  ),
  alert: (
    <>
      <Soft>
        <path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3z" />
      </Soft>
      <path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3zM12 9.5v4" />
      <circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
};
