"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ViewTransition, useEffect, useMemo, useState } from "react";
import { categoryLabel, projectHref } from "@/content/site";
import type { Category, Photo, Project } from "@/content/types";
import { Icon, linkIcon } from "./icon";
import { Tilt } from "./motion";


/** The photo keeps the same view-transition name on the card and the case study, so it morphs between them. */
export function ProjectCover({ project, className, priority }: { project: Project; className: string; priority?: boolean }) {
  if (!project.cover) {
    return (
      <div className={`flex flex-col justify-end gap-1 bg-raised p-6 ${className}`} aria-hidden="true">
        <span className="text-xs text-subtle">{project.categories.map((c) => categoryLabel[c]).join(" · ")}</span>
        <strong className="max-w-[18ch] text-xl leading-tight font-medium">{project.title}</strong>
      </div>
    );
  }
  return (
    <ViewTransition name={`cover-${project.id}`} share="morph" default="none">
      <Image
        src={project.cover.src}
        alt=""
        width={1600}
        height={1000}
        priority={priority}
        className={`object-cover ${className}`}
      />
    </ViewTransition>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const caseStudy = project.caseStudy !== false;
  const primary = caseStudy ? projectHref(project) : project.links[0]?.href ?? "#";
  const secondary = caseStudy ? project.links.filter((l) => ["live", "code", "paper"].includes(l.kind)) : [];

  return (
    <Tilt max={5} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-surface transition-colors hover:border-line-strong hover:bg-surface-2 focus-within:border-accent">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raised">
          <ProjectCover project={project} className="size-full" />
          {project.badge && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-bg/85 px-2 py-1 text-xs font-medium backdrop-blur-sm">
              <Icon name="award" className="size-3.5 text-muted" />
              {project.badge}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="text-xs text-subtle">{project.categories.map((c) => categoryLabel[c]).join(" · ")}</p>
          <h3 className="text-lg">
            {caseStudy ? (
              <Link href={primary} className="after:absolute after:inset-0 after:z-[1] focus-visible:outline-none">
                {project.title}
              </Link>
            ) : (
              <a href={primary} target="_blank" rel="noopener" className="after:absolute after:inset-0 after:z-[1] focus-visible:outline-none">
                {project.title}
              </a>
            )}
          </h3>
          <p className="text-sm text-muted">{project.summary}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.slice(0, 4).map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
            <span className="inline-flex min-h-8 items-center gap-1 text-xs font-medium" aria-hidden="true">
              {caseStudy ? "Case study" : project.links[0]?.label}
              <Icon name={caseStudy ? "arrow-right" : "external"} className="size-3.5" />
            </span>
            {secondary.length > 0 && (
              <div className="relative z-[2] flex gap-2">
                {secondary.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-muted hover:text-fg">
                    <Icon name={linkIcon[l.kind]} className="size-3.5" />
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

const filters: ("all" | Category)[] = ["all", "robotics", "software", "ai"];

/** Plain grid (no filters) used as the pre-rendered HTML before the interactive grid takes over. */
export function StaticProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}

type Filter = "all" | Category;
const asFilter = (v: string | null): Filter => (v && (filters as string[]).includes(v) ? (v as Filter) : "all");

/** Projects page: the filter lives in ?filter= so a filtered view can be shared (and old links keep working). */
export function UrlProjectGrid({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = asFilter(params.get("filter"));
  return (
    <ProjectGrid
      key={fromUrl}
      projects={projects}
      initial={fromUrl}
      onChange={(f) => router.replace(f === "all" ? "/projects/" : `/projects/?filter=${f}`, { scroll: false })}
    />
  );
}

/** Filterable grid of project cards. */
export function ProjectGrid({
  projects,
  initial = "all",
  onChange,
}: {
  projects: Project[];
  initial?: Filter;
  onChange?: (f: Filter) => void;
}) {
  const [current, setCurrent] = useState<Filter>(initial);

  const shown = useMemo(
    () => (current === "all" ? projects : projects.filter((p) => p.categories.includes(current))),
    [current, projects]
  );
  const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.categories.includes(f)).length);

  const choose = (f: Filter) => {
    setCurrent(f);
    onChange?.(f);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f: Filter) => (
          <button
            key={f}
            type="button"
            aria-pressed={current === f}
            onClick={() => choose(f)}
            className="min-h-10 cursor-pointer rounded-full border border-line px-4 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {f === "all" ? "All" : categoryLabel[f]}
            <span className="ml-1 font-mono text-xs opacity-60">{count(f)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Showing {shown.length} projects</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

/** Case-study photo grid with a keyboard-friendly viewer (native <dialog>). */
export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (!dialog) return;
    if (index === null) {
      if (dialog.open) dialog.close();
    } else if (!dialog.open) {
      dialog.showModal();
    }
  }, [index, dialog]);

  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
        {photos.map((g, i) => (
          <button
            key={g.src}
            type="button"
            onClick={() => setIndex(i)}
            className="cursor-zoom-in overflow-hidden rounded-[10px] border border-line bg-surface text-left hover:border-line-strong"
            aria-label={`Enlarge: ${g.alt}`}
          >
            <Image src={g.src} alt={g.alt} width={400} height={300} className="aspect-[4/3] w-full object-cover" />
            {g.caption && <span className="block px-2.5 py-2 text-xs text-muted">{g.caption}</span>}
          </button>
        ))}
      </div>
      <dialog
        ref={setDialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[92vh] max-w-[min(1200px,94vw)] bg-transparent p-0 text-fg backdrop:bg-black/90"
        aria-label="Image viewer"
      >
        {index !== null && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-size viewer, natural dimensions */}
            <img src={photos[index].src} alt={photos[index].alt} className="mx-auto max-h-[80vh] w-auto rounded-[10px]" />
            <figcaption className="mt-3 text-center text-sm text-muted">
              {photos[index].caption} ({index + 1}/{photos.length})
            </figcaption>
          </figure>
        )}
        <button type="button" onClick={() => setIndex(null)} className="fixed top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-md border border-line bg-raised text-muted" aria-label="Close">
          <Icon name="x" />
        </button>
      </dialog>
    </>
  );
}

