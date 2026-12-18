"use client";

import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";

export type IndexProject = {
  id: string;
  type: string;
  name: string;
  href: string;
  description: string;
  category: string;
  status: string;
};

const mono = "font-mono text-[11px] uppercase tracking-[0.14em]";
const ring =
  "outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function ProjectIndex({
  projects,
  labels,
}: {
  projects: IndexProject[];
  labels: {
    all: string;
    placeholder: string;
    search: string;
    empty: string;
    clear: string;
    filter: string;
    newTab: string;
  };
}) {
  const [type, setType] = useState("all");
  const [query, setQuery] = useState("");

  const types = [...new Map(projects.map((p) => [p.type, p.category])).entries()];
  const q = query.trim().toLowerCase();
  const visible = projects.filter(
    (p) =>
      (type === "all" || p.type === type) &&
      (!q || [p.name, p.description, p.category, p.status].join(" ").toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="mt-10 flex flex-col gap-4">
        <div className="relative">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-ink/40 pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.placeholder}
            aria-label={labels.search}
            className={`${ring} border-ink/15 bg-ink/[0.025] placeholder:text-ink/40 focus:border-ink/40 h-11 w-full rounded-[8px] border pr-3 pl-10 text-[15px] transition-colors`}
          />
        </div>

        <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2">
          {[["all", labels.all] as const, ...types].map(([id, label]) => {
            const on = type === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setType(id)}
                className={`${ring} ${mono} h-9 rounded-[8px] border px-3.5 text-[11px] transition-[background-color,color,border-color] duration-300 active:scale-[0.97] ${
                  on
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} / {projects.length}
      </p>

      <ol className="border-ink mt-6 border-t">
        {visible.map((project, index) => (
          <li key={project.id} className="border-ink/15 border-b">
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`${ring} group grid grid-cols-[2rem_1fr_auto] items-start gap-x-3 py-6 sm:grid-cols-[2.5rem_1fr_auto]`}
            >
              <span className={`${mono} text-clay-deep pt-3`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h2 className="group-hover:text-clay-deep font-serif text-[clamp(2rem,8vw,2.75rem)] leading-none tracking-[-0.015em] transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                  {project.name}
                </h2>
                <p className="text-ink/60 mt-3 max-w-[46ch] text-[14px] leading-relaxed text-pretty">
                  {project.description}
                </p>
                <p className={`${mono} text-ink/45 mt-3 text-[10px]`}>
                  {project.category} <span aria-hidden>/</span> {project.status}
                </p>
              </div>
              <span className="bg-ink text-paper group-hover:bg-clay-deep mt-1 grid size-8 place-items-center rounded-[8px] transition-[background-color,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
              <span className="sr-only">({labels.newTab})</span>
            </a>
          </li>
        ))}
      </ol>

      {visible.length === 0 && (
        <div className="border-ink/15 border-b py-12 text-center">
          <p className="text-ink/60 text-[15px]">{labels.empty}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setType("all");
            }}
            className={`${ring} text-ink decoration-ink/30 hover:decoration-ink mt-3 rounded text-[14px] underline underline-offset-2`}
          >
            {labels.clear}
          </button>
        </div>
      )}
    </div>
  );
}
