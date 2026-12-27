import type { WithContext, Person, WebSite } from "schema-dts";
import Image from "next/image";
import { HeroAscii } from "@/components/hero-ascii";
import { HeroDilation } from "@/components/hero-dilation";
import { ArrowUpRight } from "@/components/icons";
import { LiveDot, Pop, Reveal } from "@/components/motion";
import { Rich } from "@/components/rich";
import { focus, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StickyHeader } from "@/components/sticky-header";
import { email, socials } from "@/content";
import avatar from "../../../public/viincnt-avatar.jpg";
import { getDictionary, getLocale } from "./dictionaries";

const names = { en: "Vincent Matthew", fr: "Vincent Matthew", pt: "Vicente Matheus" } as const;

const buildPerson = (locale: keyof typeof names): WithContext<Person> => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://viincnt.com/#person",
  name: names[locale],
  alternateName: ["Vincent Matthew", "Vicente Matheus", "viincnt"].filter(
    (n) => n !== names[locale],
  ),
  url: "https://viincnt.com/en",
  jobTitle: "Product Engineer",
  email: "contact@viincnt.com",
  image: "https://viincnt.com/viincnt-avatar.jpg",
  sameAs: ["https://github.com/viincnt", "https://www.instagram.com/https_viincent"],
});

const website: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://viincnt.com/#website",
  name: "viincnt",
  url: "https://viincnt.com",
  inLanguage: ["en", "pt-BR", "fr"],
  author: { "@id": "https://viincnt.com/#person" },
};

export default async function Page() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-[640px] px-4 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPerson(locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <a
        href="#contact"
        className={`${focus} bg-ink text-paper fixed top-3 left-3 z-50 -translate-y-20 rounded-md px-4 py-2.5 text-sm transition-transform focus-visible:translate-y-0`}
      >
        {dict.a11y.skip}
      </a>

      <StickyHeader>
        <SiteHeader locale={locale} dict={dict} contactHref="#contact" />
      </StickyHeader>

      <main>
        {/* Profile */}
        <section aria-labelledby="name">
          {/* Cover: the black hole, bleeding past the column on both sides */}
          <div className="relative left-1/2 h-[300px] w-screen -translate-x-1/2 sm:h-[400px]">
            <HeroAscii className="size-full [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_78%,transparent)]" />
          </div>

          <div className="px-1 sm:px-0">
            <div className="flex items-end justify-between gap-4">
              <Pop delay={0.5} className="relative z-10 -mt-12 ml-3 sm:-mt-14 sm:ml-4">
                <Image
                  src={avatar}
                  alt="viincnt"
                  priority
                  placeholder="blur"
                  sizes="96px"
                  className="ring-paper size-24 rounded-[4px] object-cover ring-4 sm:size-28"
                />
              </Pop>
              <div className="relative">
                <HeroDilation
                  copy={dict.hero.dilation}
                  className="bg-paper/75 absolute right-0 bottom-full z-10 mb-3 rounded-[4px] px-2 py-1.5 font-mono text-[10.5px] tracking-[0.06em] whitespace-nowrap uppercase"
                />
              </div>
            </div>

            <Reveal delay={0.65} eager className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <h1 id="name" className="font-serif text-5xl leading-none tracking-[-0.02em]">
                  {dict.hero.name}
                  <span className="text-clay">.</span>
                </h1>
                <nav aria-label={dict.elsewhere.label}>
                  <ul className="flex gap-2">
                    {socials.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          aria-label={label}
                          title={label}
                          target={href.startsWith("mailto:") ? undefined : "_blank"}
                          rel="noreferrer"
                          className={`${focus} border-ink/10 text-ink hover:border-ink hover:bg-ink hover:text-paper grid size-11 place-items-center rounded-[4px] border transition-[background-color,color,border-color,translate] duration-300 hover:-translate-y-0.5 active:translate-y-0`}
                        >
                          <Icon className="size-[18px]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              <p className="text-ink/60 mt-2 font-mono text-[11.5px] tracking-[0.06em] uppercase">
                {dict.hero.role}
              </p>
            </Reveal>

            <Reveal delay={0.9} eager className="mt-5">
              <p className="text-ink/80 font-serif text-[1.5rem] leading-[1.2] tracking-[-0.01em] text-pretty">
                <Rich text={dict.hero.lede} em="text-clay" />
              </p>
              <p className="text-ink/70 mt-4 inline-flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.06em] uppercase">
                <LiveDot />
                {dict.hero.status}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Projects, not listed yet */}
        <section aria-labelledby="work-title" className="mt-20">
          <Reveal>
            <h2
              id="work-title"
              className="border-ink border-b pb-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.015em]"
            >
              {dict.work.label}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="border-ink/20 mt-6 rounded-[4px] border border-dashed px-5 py-10 text-center">
              <p className="font-serif text-[1.75rem] leading-tight tracking-[-0.01em]">
                {dict.work.soon}
                <span className="text-clay">.</span>
              </p>
              <p className="text-ink/60 mt-2 text-[14px]">{dict.work.soonHint}</p>
            </div>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="mt-16 scroll-mt-6">
          <Reveal>
            <div className="border-line bg-night rounded-[4px] border px-6 py-9 sm:px-10 sm:py-12">
              <p className="text-clay font-mono text-[11px] tracking-[0.06em] uppercase">
                {dict.contact.label}
              </p>
              <h2
                id="contact-title"
                className="mt-5 font-serif text-[clamp(2.5rem,8vw,3.5rem)] leading-[1] tracking-[-0.02em]"
              >
                {dict.contact.titleStart} <em className="text-clay">{dict.contact.titleEnd}</em>
              </h2>
              <a
                href={`mailto:${email}`}
                className={`${focus} bg-clay text-paper hover:bg-clay-deep mt-8 inline-flex min-h-11 items-center gap-2 rounded-[4px] px-5 py-3 text-[13px] break-all transition-colors duration-300`}
              >
                {email}
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
