import type { Metadata } from "next";
import { DELETE_SECTIONS } from "@/content/delete-account";
import { LEGAL_UPDATED } from "@/constants/landing";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = { title: "Delete your account · Basquet", description: "How to delete your Basquet account and what happens to your data." };

export default function DeleteAccountPage() {
  return <LegalPage title="Delete your Basquet account" updated={LEGAL_UPDATED} intro="You can delete your account in the app or by email. Here’s how, and what happens to your data." sections={DELETE_SECTIONS} />;
}
