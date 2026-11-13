import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasketsSection } from "@/features/landing/BasketsSection";
import { FaqSection } from "@/features/landing/FaqSection";
import { GetAppBand } from "@/features/landing/GetAppBand";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { track } from "@/lib/observability/analytics";
import { DEMO_BASKET } from "@/constants/demo-basket";

describe("landing page", () => {
  it("sends the hero button into the web app's baskets, with no sign-in link on the landing", () => {
    render(<Hero baskets={[DEMO_BASKET]} />);
    expect(screen.getByRole("link", { name: "Explore baskets" })).toHaveAttribute("href", "http://localhost:3100/baskets");
    expect(screen.queryByRole("link", { name: "Start with $5" })).not.toBeInTheDocument();
  });

  it("shows the app's screens as phones, following one basket through the steps", () => {
    render(<Hero baskets={[DEMO_BASKET]} />);
    expect(screen.getByRole("figure", { name: "Basquet Home screen" })).toBeInTheDocument();
    render(<HowItWorks basket={DEMO_BASKET} />);
    for (const name of ["Moonshots basket screen", "Buy Moonshots screen", "You own Moonshots screen"]) {
      expect(screen.getByRole("figure", { name })).toBeInTheDocument();
    }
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
