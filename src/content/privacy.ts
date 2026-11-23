import type { LegalSection } from "@/features/legal/LegalPage";
import { SUPPORT_EMAIL } from "@/constants/landing";

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "What we collect",
    items: [
      "Your email address, to sign you in with a one-time code (handled by Privy). We keep your verified sign-in email to match gifts sent to it.",
      "The email address of anyone you send a gift to by email, so we can email them the gift and only they can claim it.",
      "The name, @username and photo you choose for your profile, and your X username and photo if you connect X.",
      "The country you live in and whether you are a US person, because we can only offer trading outside the United States.",
      "Your wallet address on Base, created for you when you sign up.",
      "Your trades, deposits, gifts, recurring buys and balances.",
      "What you post, react to, follow, bookmark, report or block.",
      "Your Ask conversations: the questions you ask and the answers, saved to your account so you can come back to them.",
      "A push notification token for your phone, if you allow notifications.",
      "Crash and error reports, without your name, email or messages.",
      "How you use the app (screens opened, buttons tapped), linked to your account ID.",
      "Your IP address, for security and rate limits, and the country it places you in, because Basquet can only be used where tokenized stocks are offered. We don't store your location.",
    ],
  },
  {
    title: "How we use it",
    items: [
      "To run Basquet: sign you in, place your trades, show your portfolio and send gifts.",
      "To check you can use Basquet where you live.",
      "To keep accounts safe and stop abuse.",
      "To send the notifications you turned on.",
      "To find bugs and make the app better.",
    ],
    paragraphs: ["We don’t sell your data and we don’t use it for advertising."],
  },
  {
    title: "What other people can see",
    paragraphs: [
      "Your profile, posts, reactions, the baskets you made and the baskets you hold are visible to other Basquet users. Trades on Base are recorded on a public blockchain, where anyone can see transactions for a wallet address.",
    ],
  },
  {
    title: "Who we share it with",
    paragraphs: ["Only the services that help us run Basquet, and only what each one needs:"],
    items: [
      "Privy, for sign-in and your wallet.",
      "Coinbase, which serves the stock logos the apps load: your IP address, as with any image.",
      "Anthropic, to answer questions you ask in Ask.",
      "Sentry, for crash and error reports.",
      "PostHog, for product analytics.",
      "Expo, to deliver push notifications.",
      "Resend, to email someone a gift you sent them: their email address and the gift details.",
      "Railway, which hosts our servers and database.",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "We keep your account data while you have an account. Ask conversations are saved to your account until you delete them or your account. When you delete your account we remove your profile, posts, follows, bookmarks, notifications, devices and Ask conversations. We keep records of trades, deposits and gifts for as long as the law requires.",
    ],
  },
  {
    title: "Your choices",
    items: [
      "Delete your account in the app: Settings, Security, Delete account. You can also ask us by email.",
      "Delete any Ask conversation from the Chats list in Ask on the web app.",
      "Turn notifications off at any time in Settings or on your phone.",
      `Ask us for a copy of your data, or to correct it, at ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    title: "Children",
    paragraphs: ["Basquet is for people aged 18 and over. We don’t knowingly collect data from anyone younger."],
  },
  {
    title: "Changes and contact",
    paragraphs: [`If we change this policy we’ll update the date above and tell you in the app if the change matters. Questions: ${SUPPORT_EMAIL}.`],
  },
];
