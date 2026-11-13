import type { IconName } from "@/constants/icons";

// One setting, changed together with the domain.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "help@basquet.trade";

// Last change to the Privacy policy, Terms or deletion page.
export const LEGAL_UPDATED = "11 November 2026";

// Where the build is posted, day by day.
export const X_URL = "https://x.com/deeksharungta";

// The public iPhone beta on TestFlight.
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/qjH9WjCV";

export const NAV_LINKS = [
  { label: "Inside", href: "/#inside" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Baskets", href: "/#baskets" },
  { label: "FAQ", href: "/#faq" },
];

// How it works, as the slim panels: the three steps first, then what comes after the first buy.
export const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "basket", title: "Pick a basket", text: "Curated by Basquet, or built by people you follow. Every basket shows what’s inside and how it has done." },
  { icon: "zap", title: "Buy from $5", text: "One tap, no gas, no broker account. Basquet covers the network fees, so $5 buys $5." },
  { icon: "gift", title: "Share, gift or copy", text: "Post why you bought, send a basket to a friend, or copy one in a tap." },
  { icon: "repeat", title: "Recurring buys", text: "Buy the same basket every week or month, from $5. Pause or stop any time." },
  { icon: "sliders", title: "Rebalance", text: "Prices drift. One tap puts a basket back to the weights it was built with." },
  { icon: "sparkle", title: "Ask", text: "Ask about any basket or stock in plain words. It explains; you decide." },
];

// The small print beside the headline: true of every account.
export const PROMISES = [
  { title: "Gas-free", text: "Basquet covers the network fees" },
  { title: "No seed phrase", text: "Sign in with email" },
  { title: "Sell any time", text: "The money lands in your balance" },
];

export const FAQ = [
  { q: "What is a tokenized stock?", a: "A token on Base that tracks the price of a share. Basquet buys them for you and shows them like any other holding." },
  { q: "Do I need a crypto wallet?", a: "No. Sign in with email and Basquet creates your wallet for you. There’s no seed phrase to write down." },
  { q: "How much does it cost?", a: "Baskets start at $5. Basquet covers the network fees, so every buy is gas-free." },
  { q: "Can I sell any time?", a: "Yes. Sell a whole basket or a single stock whenever you like, and the money lands in your balance." },
  { q: "What happens when I gift a basket?", a: "They get a link. One tap claims it, and new friends get a wallet on the way in." },
  { q: "Is Basquet financial advice?", a: "No. Baskets, the feed and Ask help you explore, but you decide what to buy. Investing involves risk." },
];

// Only pages that exist; more come once there are pages to link to.
export const FOOTER_LINKS: { label: string; path?: string; href?: string }[] = [
  { label: "Baskets", path: "/baskets" },
  { label: "Learn", path: "/learn" },
  { label: "Ask", path: "/ask" },
  { label: "Open the web app", path: "/" },
  { label: "iPhone beta", href: TESTFLIGHT_URL },
  { label: "X", href: X_URL },
];

export const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Delete your account", href: "/delete-account" },
];

export const LEGAL =
  "Investing involves risk, including loss of the money you put in. Past returns don’t guarantee future results. Nothing on Basquet is financial advice. Tokenized stocks aren’t available in every country, including the United States.";
