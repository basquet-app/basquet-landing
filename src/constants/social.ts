import type { IconName } from "./icons";

// What you can do with other people in Basquet, as it works in the app today.
export const SOCIAL_POINTS: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Follow people", text: "Every basket they buy or sell shows up in your feed." },
  { icon: "copy", title: "Copy in one tap", text: "Buy the same basket, split the same way, from $5." },
  { icon: "trophy", title: "Earn when they copy", text: "Make a basket, and earn a small fee each time someone buys it." },
  { icon: "gift", title: "Send a basket", text: "Gift one to a username, an email or a link." },
];

// How each action looks in a post, as in the app: the verb's colour and the badge on the avatar.
export const POST_ACTIONS: Record<string, { icon: IconName; ink: string; badge: string }> = {
  Bought: { icon: "plus", ink: "text-lime", badge: "bg-lime" },
  Sold: { icon: "minus", ink: "text-down", badge: "bg-down" },
  Copied: { icon: "copy", ink: "text-ink-2", badge: "bg-ink-2" },
};

// An example feed for the picture, with real baskets and their 1-year returns (Dec 7, 2026); the people are illustrative.
export const FEED = [
  { name: "Maya Chen", handle: "maya", lime: true, action: "Bought", time: "2h", body: "Betting on the software side of AI", basket: "AI Software", tickers: ["ANT", "PLTR", "MSFT"], ret: 12.83, reactions: [{ emoji: "🚀", count: 4, mine: true }, { emoji: "🔥", count: 2, mine: false }] },
  { name: "Leo Park", handle: "leo", action: "Copied", time: "5h", body: "", basket: "Moonshots", tickers: ["SPCX", "TSLA", "MSTR"], ret: 4.24, reactions: [{ emoji: "👏", count: 1, mine: false }] },
];
