import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Baskets } from "@/features/landing/Baskets";
import { BuiltFor } from "@/features/landing/BuiltFor";
import { FaqSection } from "@/features/landing/FaqSection";
import { FeatureTiles } from "@/features/landing/FeatureTiles";
import { Hero } from "@/features/landing/Hero";
import { SideNav } from "@/features/landing/SideNav";
import { TESTFLIGHT_URL } from "@/constants/landing";
import { track } from "@/lib/observability/analytics";

describe("landing page", () => {
  it("opens the web app's baskets and the iPhone app from the hero, with no sign-in link", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Open the web app" })).toHaveAttribute("href", "http://localhost:3100/baskets");
    expect(screen.getByRole("link", { name: "Get the iPhone app" })).toHaveAttribute("href", TESTFLIGHT_URL);
    expect(screen.queryByRole("link", { name: /sign in|start with/i })).not.toBeInTheDocument();
    expect(screen.getByAltText(/AI Software basket in the Basquet web app/)).toBeInTheDocument();
  });

  it("lists the sections down the side menu, with the two ways in", () => {
    render(<SideNav />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Overview", "iPhone app", "Features", "Social", "FAQ"]);
    expect(screen.getByRole("link", { name: "Get the iPhone app" })).toHaveAttribute("target", "_blank");
  });

  it("puts the iPhone app beside three facts", () => {
    render(<BuiltFor />);
    expect(screen.getByAltText(/Basquet iPhone app/)).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("shows real baskets with how many stocks each holds", () => {
    render(<Baskets />);
    expect(screen.getByText("Big Tech")).toBeInTheDocument();
    expect(screen.getByText("6 stocks · from $5")).toBeInTheDocument();
  });

  it("numbers six feature tiles, 01 to 06", () => {
    render(<FeatureTiles />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Buy a whole basket", "Build your own", "Send it as a gift", "Recurring buys", "Ask anything", "Open on weekends"]);
    expect(screen.getByText("06")).toBeInTheDocument();
  });

  it("opens one answer at a time, starting with the first", () => {
    render(<FaqSection />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["true", "false", "false", "false"]);
    fireEvent.click(buttons[2]);
    expect(buttons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["false", "false", "true", "false"]);
  });

  it("tracking is a no-op without a PostHog key", () => {
    expect(() => track("landing_cta_clicked", { cta: "hero_open_app" })).not.toThrow();
  });
});
