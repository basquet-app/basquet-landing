import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClosingFrame } from "@/features/landing/ClosingFrame";
import { FaqSection } from "@/features/landing/FaqSection";
import { Hero } from "@/features/landing/Hero";
import { AroundPhone } from "@/features/landing/AroundPhone";
import { Features } from "@/features/landing/Features";
import { Stats } from "@/features/landing/Stats";
import { TESTFLIGHT_URL } from "@/constants/landing";
import { track } from "@/lib/observability/analytics";

describe("landing page", () => {
  it("opens the web app's baskets and the iPhone app from the hero, with no sign-in link", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Open the web app" })).toHaveAttribute("href", "http://localhost:3100/baskets");
    expect(screen.getByRole("link", { name: "Get the iPhone app" })).toHaveAttribute("href", TESTFLIGHT_URL);
    expect(screen.queryByRole("link", { name: /sign in|start with/i })).not.toBeInTheDocument();
  });

  it("shows both apps on the same basket", () => {
    render(<Hero />);
    expect(screen.getByAltText(/Basquet web app/)).toBeInTheDocument();
    expect(screen.getByAltText(/Basquet iPhone app/)).toBeInTheDocument();
  });

  it("states four facts and no user counts", () => {
    render(<Stats />);
    expect(screen.getAllByRole("definition").map((d) => d.textContent)).toEqual(["$5", "$0", "1 tap", "7 days"]);
  });

  it("shows five features, each with its own card", () => {
    render(<Features />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Buy a whole basket", "Send it as a gift", "Build your own", "Open on weekends", "Ask about anything"]);
  });

  it("puts four features around the iPhone app", () => {
    render(<AroundPhone />);
    expect(screen.getByAltText(/Basquet iPhone app/)).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  });

  it("answers the first two questions open, the rest folded", () => {
    const { container } = render(<FaqSection />);
    expect([...container.querySelectorAll("details")].map((d) => d.open)).toEqual([true, true, false, false]);
  });

  it("ends with the same two ways in", () => {
    render(<ClosingFrame />);
    expect(screen.getByRole("link", { name: "Open the web app" })).toHaveAttribute("href", "http://localhost:3100/baskets");
    expect(screen.getByRole("link", { name: "Get the iPhone app" })).toHaveAttribute("target", "_blank");
  });

  it("tracking is a no-op without a PostHog key", () => {
    expect(() => track("landing_cta_clicked", { cta: "hero_open_app" })).not.toThrow();
  });
});
