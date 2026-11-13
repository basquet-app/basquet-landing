import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasketsSection } from "@/features/landing/BasketsSection";
import { ClosingFrame } from "@/features/landing/ClosingFrame";
import { FaqSection } from "@/features/landing/FaqSection";
import { FeaturePanels } from "@/features/landing/FeaturePanels";
import { Hero } from "@/features/landing/Hero";
import { InsideSection } from "@/features/landing/InsideSection";
import { TESTFLIGHT_URL } from "@/constants/landing";
import { track } from "@/lib/observability/analytics";
import { DEMO_BASKET } from "@/constants/demo-basket";

describe("landing page", () => {
  it("opens the web app's baskets and the iPhone beta from the hero, with no sign-in link", () => {
    render(<Hero lead={DEMO_BASKET} baskets={[DEMO_BASKET]} />);
    expect(screen.getByRole("link", { name: "Explore baskets" })).toHaveAttribute("href", "http://localhost:3100/baskets");
    expect(screen.getByRole("link", { name: "Get the iPhone beta" })).toHaveAttribute("href", TESTFLIGHT_URL);
    expect(screen.queryByRole("link", { name: /sign in|start with/i })).not.toBeInTheDocument();
  });

  it("names the real stocks inside the live baskets along the hero's floor", () => {
    render(<Hero lead={DEMO_BASKET} baskets={[DEMO_BASKET]} />);
    for (const { label } of DEMO_BASKET.allocation) expect(screen.getAllByText(label).length).toBeGreaterThan(0);
  });

  it("shows the lead basket's weights and opens it in the app", () => {
    render(<InsideSection lead={DEMO_BASKET} />);
    expect(screen.getByRole("region", { name: `What's inside ${DEMO_BASKET.name}` })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(DEMO_BASKET.name) })).toHaveAttribute("href", `http://localhost:3100/baskets/${DEMO_BASKET.id}`);
  });

  it("opens one how-it-works panel at a time, following the pointer or keyboard focus", () => {
    render(<FeaturePanels />);
    expect(screen.getByRole("heading", { name: "Pick a basket" })).toBeInTheDocument();
    fireEvent.focus(screen.getByRole("listitem", { name: "Rebalance" }));
    expect(screen.getByRole("heading", { name: "Rebalance" })).toBeInTheDocument();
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

  it("ends with the web app and the iPhone beta", () => {
    render(<ClosingFrame />);
    expect(screen.getByRole("link", { name: "Open the web app" })).toHaveAttribute("href", "http://localhost:3100/");
    expect(screen.getByRole("link", { name: "Get the iPhone beta" })).toHaveAttribute("target", "_blank");
  });

  it("tracking is a no-op without a PostHog key", () => {
    expect(() => track("landing_cta_clicked", { cta: "hero_open_app" })).not.toThrow();
  });
});
