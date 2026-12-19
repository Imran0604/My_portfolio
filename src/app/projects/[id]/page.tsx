import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, linkIcon } from "@/components/icon";
import { Reveal } from "@/components/motion";
import { Gallery, ProjectCover } from "@/components/projects";
import { BackLink } from "@/components/sections";
import { projects } from "@/content/projects";
import { categoryLabel, projectHref } from "@/content/site";

const studies = [...projects]
  .sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99))
  .filter((p) => p.caseStudy !== false);

// Static export: every case-study page is generated at build time, nothing else exists.
export const dynamicParams = false;
export function generateStaticParams() {
  return studies.map((p) => ({ id: p.id }));
}

export async function generateMetadata(props: PageProps<"/projects/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const p = studies.find((s) => s.id === id);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: p.cover ? { images: [{ url: p.cover.src }] } : undefined,
  };
}

export default async function CaseStudyPage(props: PageProps<"/projects/[id]">) {
  const { id } = await props.params;
  const index = studies.findIndex((s) => s.id === id);
  const p = studies[index];
  if (!p) notFound();

  const prev = studies[(index - 1 + studies.length) % studies.length];
  const next = studies[(index + 1) % studies.length];

  const sections = [
    p.overview && { id: "overview", title: "Overview", body: <p className="max-w-[68ch] text-lg text-muted">{p.overview}</p> },
    p.problem && { id: "problem", title: "The problem", body: <p className="max-w-[68ch] text-lg text-muted">{p.problem}</p> },
    p.contributions?.length && {
      id: "role",
      title: "What I did",
      body: (
        <ul className="grid max-w-[68ch] list-disc gap-2.5 pl-5 text-muted marker:text-subtle">
          {p.contributions.map((c) => <li key={c}>{c}</li>)}
        </ul>
      ),
    },
    p.system?.length && {
      id: "system",
      title: "How it works",
      body: (
        <div className="grid gap-4 md:grid-cols-2">
          {p.system.map((s) => (
            <div key={s.title} className="rounded-[10px] border border-line bg-surface p-6">
              <h3 className="mb-1.5 text-base">{s.title}</h3>
              <p className="text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      ),
    },
    p.embed && {
      id: "model",
      title: "3D model",
      body: (
        <div className="overflow-hidden rounded-[14px] border border-line bg-black">
          <iframe src={p.embed.src} title={p.embed.title} loading="lazy" className="aspect-[16/10] w-full border-0" />
        </div>
      ),
    },
    p.video && {
      id: "demo",
      title: "Demo",
      body: (
        <div className="overflow-hidden rounded-[14px] border border-line bg-black">
          <video src={p.video.src} controls preload="metadata" playsInline title={p.video.title} className="w-full" />
        </div>
      ),
    },
    p.results?.length && {
      id: "results",
      title: "Results",
      body: (
        <ul className="grid max-w-[68ch] list-disc gap-2.5 pl-5 text-muted marker:text-subtle">
          {p.results.map((r) => <li key={r}>{r}</li>)}
        </ul>
      ),
    },
    p.gallery && p.gallery.length > 1 && { id: "gallery", title: "Gallery", body: <Gallery photos={p.gallery} /> },
  ].filter(Boolean) as { id: string; title: string; body: React.ReactNode }[];

  return (
    <article className="container-page">
      <header className="pt-12 pb-8">
        <BackLink href="/projects/" label="All projects" />
        {p.badge && (
          <p className="mb-4 flex w-fit items-center gap-1 rounded-full border border-line-strong px-3 py-1 text-xs font-medium">
            <Icon name="award" className="size-3.5 text-muted" />
            {p.badge}
          </p>
        )}
        <p className="eyebrow">{p.categories.map((c) => categoryLabel[c]).join(" · ")}</p>
        <h1 className="max-w-[20ch] text-[clamp(2.4rem,1.6rem+3.6vw,4.25rem)] tracking-[-0.02em]">{p.title}</h1>
        <p className="mt-4 max-w-[62ch] text-lg text-muted">{p.summary}</p>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-3">
          {[["My role", p.role], ["Context", p.context], ["Stack", p.stack.join(", ")]].map(([k, v]) => (
            <div key={k} className="bg-raised px-6 py-4">
              <dt className="mb-1 text-sm text-subtle">{k}</dt>
              <dd className="text-sm">{v}</dd>
            </div>
          ))}
        </dl>
        {p.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.map((l, i) => (
              <a key={l.href} className={`btn ${i === 0 ? "btn-primary" : ""}`} href={l.href} {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener" } : {})}>
                <Icon name={linkIcon[l.kind]} />
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {p.cover && (
        <figure className="overflow-hidden rounded-[14px] border border-line bg-surface">
          <ProjectCover project={p} priority className="max-h-[620px] w-full" />
        </figure>
      )}

      <div className="grid gap-16 pt-16 md:grid-cols-[200px_1fr]">
        <nav aria-label="On this page" className="max-md:hidden">
          <ul className="sticky top-24 grid gap-0.5 border-l border-line">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l border-transparent px-3.5 py-1.5 text-sm text-muted hover:border-muted hover:text-fg">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid min-w-0 gap-16">
          {sections.map((s) => (
            <Reveal as="section" key={s.id} className="scroll-mt-24" >
              <h2 id={s.id} className="mb-4 scroll-mt-24 text-[1.375rem]">{s.title}</h2>
              {s.body}
            </Reveal>
          ))}
        </div>
      </div>

      <nav className="mt-16 flex flex-wrap gap-4 border-t border-line pt-8" aria-label="More projects">
        <Link href={projectHref(prev)} className="grid min-w-60 flex-1 gap-1 rounded-[10px] border border-line px-6 py-4 hover:border-line-strong hover:bg-surface">
          <small className="text-sm text-subtle">Previous</small>
          <span>{prev.title}</span>
        </Link>
        <Link href={projectHref(next)} className="grid min-w-60 flex-1 gap-1 rounded-[10px] border border-line px-6 py-4 text-right hover:border-line-strong hover:bg-surface">
          <small className="text-sm text-subtle">Next</small>
          <span>{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
