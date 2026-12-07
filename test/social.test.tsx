import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Social } from "@/features/landing/Social";

describe("social section", () => {
  it("lists following, copying, earning and gifting, with an example feed drawn like the app's", () => {
    render(<Social />);
    for (const t of ["Follow people", "Copy in one tap", "Earn when they copy", "Send a basket"]) expect(screen.getByText(t)).toBeInTheDocument();
    expect(screen.getByText("AI Software")).toBeInTheDocument();
    expect(screen.getAllByText("Follow")).toHaveLength(2);
    // The app only posts buys and sells, so the example feed does too.
    expect(screen.getAllByText("Bought")).toHaveLength(2);
    expect(screen.queryByText("Copied")).toBeNull();
  });
});
