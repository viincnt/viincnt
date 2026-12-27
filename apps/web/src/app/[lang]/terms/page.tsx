import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { terms } from "@/legal";
import { getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = terms[locale];
  return {
    title: `${title} — viincnt`,
    description,
    robots: { index: false },
    alternates: { canonical: `/${locale}/terms` },
  };
}

export default async function TermsPage() {
  return <LegalPage doc={terms[await getLocale()]} />;
}
