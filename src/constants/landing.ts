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
  { label: "Overview", href: "/#top" },
  { label: "iPhone app", href: "/#iphone" },
  { label: "Features", href: "/#features" },
  { label: "Social", href: "/#social" },
  { label: "FAQ", href: "/#faq" },
];

// Beside the phone, as rows: facts true of every account.
export const FACTS: { icon: IconName; title: string }[] = [
  { icon: "zap", title: "No network fees" },
  { icon: "swap", title: "Sell any time" },
  { icon: "sun", title: "Open on weekends" },
];

// Real baskets from the app (Dec 6, 2026): how many stocks each holds, and the first few of them.
export const BASKETS = [
  { name: "AI Chips", count: 4, tickers: ["NVDA", "AVGO", "AMD", "MU"] },
  { name: "Moonshots", count: 3, tickers: ["SPCX", "TSLA", "MSTR"] },
  { name: "AI Cloud", count: 4, tickers: ["MSFT", "GOOGL", "AMZN", "SNDK"] },
  { name: "Big Tech", count: 6, tickers: ["AAPL", "MSFT", "GOOGL", "AMZN"] },
  { name: "AI Software", count: 4, tickers: ["ANT", "PLTR", "MSFT", "ORCL"] },
  { name: "Screen Time", count: 3, tickers: ["NFLX", "META", "GOOGL"] },
  { name: "Crypto Economy", count: 2, tickers: ["CRCL", "MSTR"] },
  { name: "Health & Pharma", count: 3, tickers: ["LLY", "HIMS", "MRNA"] },
];

// Good to know: what the small print says, as features, each with its catch in plain words.
export const DETAILS: { icon: IconName; tone: string; title: string; text: string }[] = [
  { icon: "zap", tone: "bg-lime/15 text-lime", title: "No network fees", text: "Basquet pays the Base network fee on every buy, sell and gift. A basket made by someone else includes their small creator fee, shown before you buy." },
  { icon: "sun", tone: "bg-amber/15 text-amber", title: "Open every day", text: "Stocks on Base trade every day, including when US markets are closed. Prices can move more while markets are shut." },
  { icon: "shield", tone: "bg-up-soft text-up", title: "Backed by real shares", text: "Each token follows the price of a share and is backed by it. It isn’t the share itself and may not carry rights like voting." },
  { icon: "alert", tone: "bg-down-soft text-down", title: "Know the risks", text: "You can lose the money you put in, and nothing on Basquet is financial advice. Not available in every country, including the United States." },
];

// The numbered tiles, in order; each tile's picture is chosen by its key.
export const TILES = [
  { key: "split", title: "Buy a whole basket", text: "Your money is split across every stock and bought in one go." },
  { key: "weights", title: "Build your own", text: "Pick the stocks, set the weights and share it. Earn a small fee when others buy it." },
  { key: "gift", title: "Send it as a gift", text: "To a username, an email or as a link. They claim it in one tap." },
  { key: "recurring", title: "Recurring buys", text: "The same basket every week or month, from $5. Pause or cancel any time." },
  { key: "ask", title: "Ask anything", text: "Ask about a basket or a stock in plain words. It explains, and you decide." },
  { key: "weekend", title: "Open on weekends", text: "Stocks on Base trade every day, so you can buy on a Saturday." },
] as const;

// The small print beside the headline: true of every account.
export const PROMISES = [
  { title: "No network fees", text: "We pay them for you" },
  { title: "Sign in with email", text: "No seed phrase to save" },
  { title: "Sell any time", text: "Cash goes back to your balance" },
];

export const FAQ = [
  { q: "What is a tokenized stock?", a: "A token on Base that follows the price of one share and is backed by the real share. We buy them for you and show them like any other holding." },
  { q: "Do I need a crypto wallet?", a: "No. Sign in with email, Apple or Google and we set up a wallet for you. There’s no seed phrase to write down." },
  { q: "How much does it cost?", a: "Baskets start at $5. We pay the network fees on every buy, sell and gift. A basket made by someone else includes their small creator fee, shown before you buy." },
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

// How it works, step by step; the phone beside the steps shows each one as you scroll.
export const STEPS = [
  { key: "pick", title: "Pick an idea", text: "AI chips, moonshots, the companies you use every day. Each basket holds a few stocks around one idea." },
  { key: "buy", title: "Buy it for $5", text: "One tap splits your money across every stock inside. We pay the network fee." },
  { key: "hold", title: "Hold it, or sell any time", text: "The stocks land in your own wallet. Add more, sell some or sell it all, any day of the week." },
] as const;
