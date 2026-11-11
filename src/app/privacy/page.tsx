import type { Metadata } from "next";
import { PRIVACY_SECTIONS } from "@/content/privacy";
import { LEGAL_UPDATED } from "@/constants/landing";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy policy · Basquet", description: "What Basquet collects, why, and your choices." };

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" updated={LEGAL_UPDATED} intro="This explains what Basquet collects when you use the app and website, why, who we share it with, and the choices you have." sections={PRIVACY_SECTIONS} />;
}
