import type { Metadata } from "next";
import { TERMS_SECTIONS } from "@/content/terms";
import { LEGAL_UPDATED } from "@/constants/landing";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = { title: "Terms · Basquet", description: "The terms for using Basquet." };

export default function TermsPage() {
  return <LegalPage title="Terms" updated={LEGAL_UPDATED} intro="These terms apply when you use the Basquet app or website. By using Basquet you agree to them." sections={TERMS_SECTIONS} />;
}
