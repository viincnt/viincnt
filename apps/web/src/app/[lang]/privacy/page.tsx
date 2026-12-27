import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/legal";
import { getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = privacy[locale];
  return {
    title: `${title} — viincnt`,
    description,
    robots: { index: false },
    alternates: { canonical: `/${locale}/privacy` },
  };
}

export default async function PrivacyPage() {
  return <LegalPage doc={privacy[await getLocale()]} />;
}
