import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { focus } from "@/components/site-chrome";

export const eyebrow = "font-mono text-[11px] uppercase tracking-[0.14em]";

export function ProjectCard({
  index,
  name,
  href,
  description,
  category,
  status,
  dark,
  external = true,
  newTab,
}: {
  index: number;
  name: string;
  href: string;
  description: string;
  category: string;
  status: string;
  dark?: boolean;
  external?: boolean;
  newTab: string;
}) {
  return (
    <Reveal delay={index * 0.06}>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={`${focus} group border-ink/10 bg-ink/[0.025] hover:border-ink/20 hover:bg-ink/[0.055] flex flex-col gap-4 rounded-[12px] border p-5 transition-[background-color,border-color] duration-300`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <span className={`${eyebrow} text-clay-deep`}>{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-[1.5rem] leading-tight tracking-[-0.01em]">{name}</h3>
          </div>
          <span className="bg-ink text-paper group-hover:bg-clay-deep grid size-8 shrink-0 place-items-center rounded-[8px] transition-[background-color,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
        <p className="text-ink/65 text-[14px] leading-relaxed text-pretty">{description}</p>
        <p
          className={`${eyebrow} border-ink/10 text-ink/60 inline-flex w-fit items-center gap-2 rounded-[6px] border px-2.5 py-1 text-[10px]`}
        >
          <span aria-hidden className={`size-1.5 rounded-full ${dark ? "bg-ink" : "bg-clay"}`} />
          {category} / {status}
        </p>
        {external && <span className="sr-only">({newTab})</span>}
      </a>
    </Reveal>
  );
}
