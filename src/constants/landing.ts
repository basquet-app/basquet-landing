import type { IconName } from "@/constants/icons";

// One setting, changed together with the domain. The default is a placeholder on a domain we don't own yet: set this before launch.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "help@basquet.app";

// Last change to the Privacy policy, Terms or deletion page.
export const LEGAL_UPDATED = "11 November 2026";

export const NAV_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Baskets", href: "/#baskets" },
  { label: "Gifting", href: "/#friends" },
  { label: "FAQ", href: "/#faq" },
];

export const TRUST_TICKS = ["Gas-free", "No seed phrase", "Sell any time"];

export const STEPS = [
  { title: "Pick a basket", text: "Curated by Basquet, or built by people you follow. Every basket shows what’s inside and how it has done." },
  { title: "Buy from $5", text: "One tap, no gas, no broker account. Buy once, or set it to buy every week." },
  { title: "Share, gift or copy", text: "Post why you bought, send a basket to a friend, or copy one in a tap." },
];

export const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "zap", title: "Gas-free on Base", text: "Basquet covers the network fees, so $5 buys $5." },
  { icon: "shield", title: "No seed phrases", text: "Sign in with email. Your wallet is created for you." },
  { icon: "sparkle", title: "Start in a minute", text: "From sign-in to your first basket in three taps." },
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
export const FOOTER_LINKS = [
  { label: "Baskets", path: "/baskets" },
  { label: "Learn", path: "/learn" },
  { label: "Ask", path: "/ask" },
  { label: "Open the web app", path: "/" },
];

export const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Delete your account", href: "/delete-account" },
];

export const LEGAL =
  "Investing involves risk, including loss of the money you put in. Past returns don’t guarantee future results. Nothing on Basquet is financial advice. Tokenized stocks aren’t available in every country, including the United States.";
