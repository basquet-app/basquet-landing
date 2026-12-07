import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Baskets } from "@/features/landing/Baskets";
import { HowItWorks } from "@/features/landing/HowItWorks";

class Observer {
  observe() {}
  disconnect() {}
}
globalThis.IntersectionObserver = Observer as unknown as typeof IntersectionObserver;
// Motion off, so numbers show their final value straight away.
window.matchMedia = (() => ({ matches: true })) as unknown as typeof window.matchMedia;

describe("landing motion", () => {
  it("shows the stocks in each basket, and the counts only with data", () => {
    const { rerender } = render(<Baskets stockCount={25} basketCount={14} />);
    expect(screen.getByText("NVDA · AVGO · AMD · MU")).toBeInTheDocument();
    expect(screen.getByText(/AAPL · MSFT · GOOGL · AMZN/)).toHaveTextContent("+2");
    expect(screen.queryByText(/past year/)).not.toBeInTheDocument();
    expect(screen.getByText("stocks to pick from")).toBeInTheDocument();
    rerender(<Baskets />);
    expect(screen.queryByText("stocks to pick from")).not.toBeInTheDocument();
  });

  it("walks through three steps", () => {
    render(<HowItWorks />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Pick an idea", "Buy it for $5", "Hold it, or sell any time"]);
  });
});
