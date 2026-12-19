/* Server-rendered building blocks shared by the pages. */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { awards, education, experience, publication, site, skills } from "@/content/site";
import { Icon, type IconName } from "./icon";
import { CopyEmail } from "./interactive";
import { Reveal } from "./motion";

export function SectionHeading({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <Reveal tilt className="mb-12 flex flex-wrap items-end justify-between gap-4 max-sm:mb-8">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">{title}</h2>
        {lede && <p className="mt-3 max-w-[60ch] text-muted">{lede}</p>}
      </div>
      {children}
    </Reveal>
  );
}

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-line py-24 max-sm:py-16 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function ExperienceList() {
  return (
    <ol className="grid gap-4">
      {experience.map((e) => (
        <Reveal as="li" key={e.title} className="grid gap-8 rounded-[14px] border border-line bg-surface p-8 md:grid-cols-[200px_1fr] max-md:gap-3 max-md:p-6">
          <div className="font-mono text-sm leading-relaxed text-muted">
            {e.when}
            {e.tag && <span className="mt-2 block w-fit rounded-full border border-line-strong px-2 py-1 text-xs text-fg">{e.tag}</span>}
          </div>
          <div>
            <h3 className="text-lg">{e.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {e.orgHref ? (
                <a href={e.orgHref} target="_blank" rel="noopener" className="border-b border-line-strong hover:text-fg">
                  {e.org.split(" / ")[0]}
                </a>
              ) : (
                e.org.split(" / ")[0]
              )}
              {e.org.includes(" / ") && ` / ${e.org.split(" / ").slice(1).join(" / ")}`}
            </p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-muted marker:text-subtle">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2">
              {e.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function PublicationCard() {
  return (
    <Reveal className="mb-6 grid items-center gap-6 rounded-[14px] border border-line-strong bg-surface p-8 md:grid-cols-[auto_1fr_auto] max-md:p-6">
      <span className="grid size-12 place-items-center rounded-[10px] border border-line bg-raised text-muted" aria-hidden="true">
        <Icon name="file-text" className="size-6" />
      </span>
      <div>
        <h3 className="text-lg">{publication.title}</h3>
        <p className="mt-1.5 text-sm text-muted">
          {publication.venue} ·{" "}
          {publication.authors.map((a, i) => (
            <span key={a}>
              {a === "R. Imran" ? <strong className="font-medium text-fg">{a}</strong> : a}
              {i < publication.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>
      <a className="btn" href={publication.href} target="_blank" rel="noopener">
        Read on IEEE Xplore <Icon name="external" />
      </a>
    </Reveal>
  );
}

export function AwardsList() {
  return (
    <Reveal as="ul" className="overflow-hidden rounded-[14px] border border-line bg-surface">
      {awards.map((a) => (
        <li key={a.title} className="grid grid-cols-[92px_1fr] items-baseline gap-4 border-line px-6 py-4 [&+&]:border-t">
          <span className={`text-sm ${"key" in a && a.key ? "text-accent" : "text-muted"}`}>{a.place}</span>
          <div>
            <strong className="block text-sm font-medium">{a.title}</strong>
            <span className="text-xs text-muted">{a.meta}</span>
          </div>
        </li>
      ))}
    </Reveal>
  );
}

export function SkillsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {skills.map((g, i) => (
        <Reveal key={g.title} delay={i * 60} className={`rounded-[14px] border border-line bg-surface p-8 max-md:p-6 ${i === skills.length - 1 ? "md:col-span-2" : ""}`}>
          <h3 className="mb-4 flex items-center gap-2 text-lg">
            <Icon name={g.icon as IconName} className="size-5 text-muted" />
            {g.title}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {g.items.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

export function EducationList() {
  return (
    <ul className="grid gap-3">
      {education.map((e) => (
        <Reveal as="li" key={e.school} className="grid grid-cols-[56px_1fr_auto] items-center gap-4 rounded-[14px] border border-line bg-surface px-6 py-4 max-sm:grid-cols-[44px_1fr]">
          <Image src={e.logo} alt="" width={56} height={56} className="size-14 rounded-full bg-white object-contain p-1 max-sm:size-11" />
          <div>
            <h3 className="text-base">{e.school}</h3>
            <p className="text-sm text-muted">{e.degree}</p>
          </div>
          <div className="text-right font-mono text-sm text-muted max-sm:col-start-2 max-sm:text-left">
            <strong className="block font-medium text-fg max-sm:mr-2 max-sm:inline">{e.grade}</strong>
            {e.when}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function ContactPanel({ heading = "Let's talk" }: { heading?: string }) {
  return (
    <Reveal className="rounded-[14px] border border-line bg-surface px-6 py-16 text-center">
      <p className="eyebrow">Contact</p>
      <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">{heading}</h2>
      <p className="mx-auto mt-3 mb-8 max-w-[52ch] text-muted">
        I&apos;m looking for Software Engineer, AI Engineer and Robotics Engineer roles. The fastest way to reach me is email.
      </p>
      <CopyEmail />
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a className="btn" href={site.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" />LinkedIn</a>
        <a className="btn" href={site.github} target="_blank" rel="noopener"><Icon name="github" />GitHub</a>
      </div>
    </Reveal>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="link-quiet mb-4 flex min-h-10 w-fit items-center gap-1 text-sm">
      <Icon name="arrow-left" />
      {label}
    </Link>
  );
}
