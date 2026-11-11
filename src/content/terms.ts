import type { LegalSection } from "@/features/legal/LegalPage";
import { SUPPORT_EMAIL } from "@/constants/landing";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Who can use Basquet",
    items: [
      "You must be 18 or over.",
      "You must not be a US person, and you must not use Basquet from the United States or its territories.",
      "You must not live in a place where using Basquet is against the law. Tokenized stocks aren’t available everywhere.",
      "The information you give us, including where you live, must be true.",
    ],
  },
  {
    title: "What you’re buying",
    paragraphs: [
      "Basquet lets you buy baskets of tokenized stocks on Base. A tokenized stock is a token that tracks the price of a share. It is not the share itself, and it may not give you the rights a shareholder has, such as voting.",
      "Baskets, the feed, leaderboards and Ask help you explore. None of it is financial advice, and you decide what to buy.",
    ],
  },
  {
    title: "Risk",
    paragraphs: [
      "Investing involves risk, including losing the money you put in. Prices move, and past returns don’t predict future ones. A basket can fall in value. The price you get can differ slightly from the price you saw, because markets move while an order fills.",
    ],
  },
  {
    title: "Your account and wallet",
    paragraphs: [
      "When you sign up, a wallet on Base is created for you through Privy. You let Basquet place trades from it, and Basquet only does that for actions you confirm, such as a buy, a sell or a recurring buy you set up. Keep access to your email safe, since it signs you in.",
      "Basquet pays the network fees for trades it places for you.",
    ],
  },
  {
    title: "Gifts",
    paragraphs: [
      "When you send a gift, the money is held until it’s claimed. If it isn’t claimed before it expires, it comes back to your balance. Whoever claims a gift link gets the gift, so share links only with the person they’re for.",
    ],
  },
  {
    title: "What you post",
    items: [
      "You’re responsible for what you post. Don’t post anything illegal, misleading, hateful, or meant to push other people to buy or sell.",
      "Don’t pretend to be someone else.",
      "We may remove posts and suspend accounts that break these rules. You can report posts and block people at any time.",
    ],
  },
  {
    title: "Fair use",
    items: [
      "Don’t try to break, overload or get around Basquet’s security or limits.",
      "Don’t use Basquet for money laundering, fraud or anything else illegal.",
    ],
  },
  {
    title: "The service",
    paragraphs: [
      "We work hard to keep Basquet running, but it may sometimes be unavailable or have bugs, and features can change. Basquet is provided as it is, and to the extent the law allows we aren’t liable for indirect losses or for losses caused by market movements, blockchain networks or services we don’t control.",
    ],
  },
  {
    title: "Ending your account",
    paragraphs: [
      "You can delete your account in the app at any time, once you hold no baskets or cash and nothing is pending. We may close accounts that break these terms or when the law requires it.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [`If we change these terms we’ll update the date above and tell you in the app if the change matters. Questions: ${SUPPORT_EMAIL}.`],
  },
];
