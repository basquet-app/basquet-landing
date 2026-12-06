import type { IconName } from "@/constants/icons";

// One setting, changed together with the domain.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "help@basquet.trade";

// Last change to the Privacy policy, Terms or deletion page.
export const LEGAL_UPDATED = "18 November 2026";

// Where the build is posted, day by day.
export const X_URL = "https://x.com/deeksharungta";

// The public iPhone beta on TestFlight.
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/qjH9WjCV";

export const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
];

// The numbers row: facts true of every account, no user counts.
export const STATS = [
  { value: "$5", label: "buys your first basket" },
  { value: "$0", label: "network fees, paid by Basquet" },
  { value: "1 tap", label: "buys every stock in a basket" },
  { value: "7 days", label: "a week, even when Nasdaq is closed" },
];

// Around the phone: what comes after the first buy, two on each side.
export const AROUND_PHONE: { icon: IconName; title: string; text: string }[] = [
  { icon: "repeat", title: "Recurring buys", text: "The same basket every week or month, from $5." },
  { icon: "sliders", title: "Rebalance", text: "One tap puts a basket back to its target weights." },
  { icon: "lock", title: "No seed phrase", text: "Sign in with email, Apple or Google. We set up your wallet." },
  { icon: "swap", title: "Sell any time", text: "A whole basket or one stock. The cash goes back to your balance." },
];

// The small print beside the headline: true of every account.
export const PROMISES = [
  { title: "No network fees", text: "We pay them for you" },
  { title: "Sign in with email", text: "No seed phrase to save" },
  { title: "Sell any time", text: "Cash goes back to your balance" },
];

export const FAQ = [
  { q: "What is a tokenized stock?", a: "A token on Base that follows the price of one share and is backed by the real share. We buy them for you and show them like any other holding." },
  { q: "Do I need a crypto wallet?", a: "No. Sign in with email, Apple or Google and we set up a wallet for you. There’s no seed phrase to write down." },
  { q: "How much does it cost?", a: "Baskets start at $5. We pay the network fees on every buy, sell and gift." },
  { q: "Is Basquet financial advice?", a: "No. Baskets, the feed and Ask help you look around, and you decide what to buy. Investing involves risk." },
];

// Only pages that exist; more come once there are pages to link to.
export const FOOTER_LINKS: { label: string; path?: string; href?: string }[] = [
  { label: "Baskets", path: "/baskets" },
  { label: "Learn", path: "/learn" },
  { label: "Ask", path: "/ask" },
  { label: "Open the web app", path: "/" },
  { label: "iPhone app", href: TESTFLIGHT_URL },
  { label: "X", href: X_URL },
];

export const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Delete your account", href: "/delete-account" },
];

export const LEGAL =
  "Investing involves risk, including loss of the money you put in. Past returns don’t guarantee future results. Nothing on Basquet is financial advice. Tokenized stocks aren’t available in every country, including the United States.";
