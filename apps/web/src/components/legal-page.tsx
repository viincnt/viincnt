import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { focus, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StickyHeader } from "@/components/sticky-header";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";
import type { LegalDoc } from "@/legal";

const link = `${focus} decoration-ink/30 hover:decoration-ink rounded underline underline-offset-2 transition-colors`;

function format(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="text-ink font-medium">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const match = part.match(/^\[(.+)\]\((.+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    const external = href.startsWith("https:");
    return (
      <a
        key={i}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={link}
      >
        {label}
      </a>
    );
  });
}

export async function LegalPage({ doc }: { doc: LegalDoc }) {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-[640px] px-4 pb-8">
      <StickyHeader>
        <SiteHeader locale={locale} dict={dict} contactHref={`/${locale}#contact`} />
      </StickyHeader>

      <main className="mt-10">
        <Link
          href={`/${locale}`}
          className={`${focus} text-ink/50 hover:text-ink inline-flex items-center gap-1.5 rounded text-[13px] transition-colors`}
        >
          <ArrowLeft className="size-4" />
          {doc.back}
        </Link>

        <article className="mt-6">
          <h1 className="font-serif text-[2.5rem] leading-tight tracking-[-0.02em]">{doc.title}</h1>
          <p className="text-ink/45 mt-2 text-[13px]">{doc.updated}</p>

          <div className="text-ink/80 mt-8 space-y-7 text-[15px] leading-relaxed">
            {doc.sections.map(([heading, body]) => (
              <section key={heading}>
                <h2 className="text-ink font-serif text-[1.4rem] leading-snug tracking-[-0.01em]">
                  {heading}
                </h2>
                <p className="mt-2">{format(body)}</p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
