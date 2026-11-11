import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasketsSection } from "@/features/landing/BasketsSection";
import { FaqSection } from "@/features/landing/FaqSection";
import { GetAppBand } from "@/features/landing/GetAppBand";
import { Hero } from "@/features/landing/Hero";
import { track } from "@/lib/observability/analytics";

describe("landing page", () => {
  it("sends both hero buttons into the web app", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Start with $5" })).toHaveAttribute("href", "http://localhost:3100/sign-in");
    expect(screen.getByRole("link", { name: "Explore baskets" })).toHaveAttribute("href", "http://localhost:3100/baskets");
  });

  it("hides the baskets section when there are no live baskets", () => {
    const { container } = render(<BasketsSection baskets={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("answers the first two questions open, the rest folded", () => {
    const { container } = render(<FaqSection />);
    const open = [...container.querySelectorAll("details")].map((d) => d.open);
    expect(open).toEqual([true, true, false, false, false, false]);
  });

  it("marks the store badges as coming soon, not as links", () => {
    render(<GetAppBand />);
    expect(screen.getByLabelText("App Store, coming soon")).not.toHaveAttribute("href");
    expect(screen.getByLabelText("Google Play, coming soon")).toBeInTheDocument();
  });

  it("tracking is a no-op without a PostHog key", () => {
    expect(() => track("landing_cta_clicked", { cta: "hero_start" })).not.toThrow();
  });
});
