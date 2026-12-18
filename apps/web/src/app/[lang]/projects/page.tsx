import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { ProjectIndex } from "@/components/project-index";
import { focus, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StickyHeader } from "@/components/sticky-header";
import { projects } from "@/content";
import { defaultLocale, htmlLang, locales } from "@/i18n-config";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return {
    title: `${dict.projects.title} — viincnt`,
    description: dict.projects.description,
    alternates: {
      canonical: `/${locale}/projects`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/projects`])),
        "x-default": `/${defaultLocale}/projects`,
      },
    },
  };
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-[640px] px-4 pb-8">
      <StickyHeader>
        <SiteHeader locale={locale} dict={dict} contactHref={`/${locale}#contact`} />
      </StickyHeader>

      <main className="mt-10">
        <Link
          href={`/${locale}#work`}
          className={`${focus} text-ink/50 hover:text-ink inline-flex items-center gap-1.5 rounded text-[13px] transition-colors`}
        >
          <ArrowLeft className="size-4" />
          {dict.projects.back}
        </Link>

        <Reveal eager className="mt-6">
          <h1 className="font-serif text-[clamp(3rem,13vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
            {dict.projects.title}
            <span className="text-clay">.</span>
          </h1>
          <p className="text-ink/60 mt-4 text-[15px]">{dict.work.allHint}</p>
        </Reveal>

        <ProjectIndex
          projects={projects.map((project) => ({
            id: project.id,
            type: project.type,
            name: project.name,
            href: project.href,
            ...dict.work.items[project.id],
          }))}
          labels={{
            all: dict.projects.all,
            placeholder: dict.projects.placeholder,
            search: dict.projects.searchLabel,
            empty: dict.projects.empty,
            clear: dict.projects.clear,
            filter: dict.projects.filterLabel,
            newTab: dict.a11y.newTab,
          }}
        />
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
