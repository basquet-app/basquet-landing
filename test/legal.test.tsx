import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import DeleteAccountPage from "@/app/delete-account/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import nextConfig from "../next.config";

describe("legal pages", () => {
  it("renders the privacy policy with every service we share data with", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeInTheDocument();
    for (const name of ["Privy", "Coinbase", "Anthropic", "Sentry", "PostHog", "Expo", "Resend", "Railway"]) {
      expect(screen.getByText(new RegExp(`^${name},`))).toBeInTheDocument();
    }
  });

  it("states the US restriction in the terms", () => {
    render(<TermsPage />);
    expect(screen.getByText(/must not be a US person/)).toBeInTheDocument();
  });

  it("explains how to delete an account in the app and by email", () => {
    render(<DeleteAccountPage />);
    expect(screen.getByRole("heading", { name: "In the app" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "By email" })).toBeInTheDocument();
  });

  it("sends old basquet.trade basket and gift links to the web app", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects.map((r) => r.source)).toEqual(expect.arrayContaining(["/baskets/:path*", "/gift/:path*", "/people/:path*"]));
    expect(redirects.every((r) => r.destination.startsWith("http://localhost:3100/"))).toBe(true);
  });
});
