import type { LegalSection } from "@/features/legal/LegalPage";
import { SUPPORT_EMAIL } from "@/constants/landing";

export const DELETE_SECTIONS: LegalSection[] = [
  {
    title: "In the app",
    items: [
      "Open Basquet and go to Settings.",
      "Open Security and tap Delete account.",
      "Type DELETE to confirm. You’ll be signed out.",
    ],
    paragraphs: ["The same option is in Settings on the web app."],
  },
  {
    title: "By email",
    paragraphs: [`Email ${SUPPORT_EMAIL} from the address you sign in with and ask us to delete your account. We’ll confirm within 7 days.`],
  },
  {
    title: "Before you delete",
    paragraphs: [
      "Sell your baskets and wait for any open order or unclaimed gift to finish. You can’t delete an account that still holds baskets or cash. If you have cash left, email us and we’ll help you move it out.",
    ],
  },
  {
    title: "What’s deleted and what’s kept",
    items: [
      "Deleted: your profile (name, @username, photo, X username, country), posts, reactions, follows, bookmarks, notifications, Ask conversations and push tokens.",
      "Kept: records of your trades, deposits and gifts, because the law requires us to keep financial records. They’re no longer linked to your name or email.",
      "Your wallet on Base stays yours.",
    ],
  },
];
