import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { ResumeMenu } from "@/components/interactive";
import { Reveal, RoleFlip, Tilt } from "@/components/motion";
import { ProjectGrid } from "@/components/projects";
import { AwardsList, ContactPanel, ExperienceList, PublicationCard, Section, SectionHeading } from "@/components/sections";
import { HeroScene } from "@/components/three/hero-scene";
import { projects } from "@/content/projects";
import { proof, site } from "@/content/site";

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="container-page relative z-10 grid items-center gap-16 pt-20 md:grid-cols-[1.35fr_1fr] md:pb-[340px] max-md:gap-8 max-md:pt-10 max-md:pb-2">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm text-muted">
              <span className="size-2 rounded-full bg-ok" aria-hidden="true" />
              {site.availability}
            </p>
            <h1 id="hero-title" className="text-[clamp(2.4rem,1.6rem+3.6vw,4.25rem)] tracking-[-0.025em]">
              {site.name}
            </h1>
            <p className="mt-3 text-[1.375rem]">
              <RoleFlip words={site.roles} final={site.role} />
            </p>
            <p className="mt-6 max-w-[56ch] text-lg text-muted">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link className="btn btn-primary" href="/projects/">
                View my work <Icon name="arrow-right" />
              </Link>
              <ResumeMenu />
            </div>
            <p className="mt-6 flex flex-wrap gap-6 text-sm">
              <a className="link-quiet inline-flex min-h-8 items-center gap-2" href={site.github} target="_blank" rel="noopener"><Icon name="github" />GitHub</a>
              <a className="link-quiet inline-flex min-h-8 items-center gap-2" href={site.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" />LinkedIn</a>
              <a className="link-quiet inline-flex min-h-8 items-center gap-2" href={`mailto:${site.email}`}><Icon name="mail" />Email</a>
            </p>
          </div>

          <div className="portrait-in w-full max-w-[400px] justify-self-end max-md:order-first max-md:max-w-[320px] max-md:justify-self-start">
            <Tilt max={10}>
              <div className="overflow-hidden rounded-[14px] border border-line bg-surface shadow-2xl shadow-black/40">
                <Image
                  src="/img/portrait.webp"
                  alt={`Portrait of ${site.name}`}
                  width={800}
                  height={872}
                  priority
                  className="aspect-[4/4.4] w-full object-cover object-[center_20%] max-md:aspect-square"
                />
              </div>
            </Tilt>
          </div>
        </div>

        {/* 3D line-follower scene: behind the lower hero on desktop, its own band on phones */}
        <HeroScene className="h-64 [mask-image:linear-gradient(to_bottom,transparent,black_28%)] md:absolute md:inset-x-0 md:bottom-0 md:h-[420px]" />
      </section>

      {/* ------------------------------------------------------------ Proof */}
      <div className="container-page pb-24 max-sm:pb-16">
        <Reveal as="ul" className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => {
            const external = p.href.startsWith("http");
            const Tag = external ? "a" : Link;
            return (
              <li key={p.label} className="bg-raised">
                <Tag
                  href={p.href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex h-full flex-col gap-1 p-6"
                >
                  <span className="mb-1 text-sm text-subtle">{p.label}</span>
                  <strong className="text-lg font-medium underline-offset-4 group-hover:underline">{p.title}</strong>
                  <span className="text-sm text-muted">{p.note}</span>
                </Tag>
              </li>
            );
          })}
        </Reveal>
      </div>

      {/* ------------------------------------------------------------ Work */}
      <Section id="work">
        <SectionHeading
          eyebrow="Selected work"
          title="Robots in the field, software in production"
          lede="Each project links to a short case study: the problem, what I did, how it works and the result"
        />
        <ProjectGrid projects={featured} />
        <div className="mt-8 flex justify-center">
          <Link className="btn" href="/projects/">
            See all {projects.length} projects <Icon name="arrow-right" />
          </Link>
        </div>
      </Section>

      {/* ------------------------------------------------------------ Experience */}
      <Section id="experience">
        <SectionHeading eyebrow="Experience" title="Experience & leadership" />
        <ExperienceList />
      </Section>

      {/* ------------------------------------------------------------ Awards */}
      <Section id="awards">
        <SectionHeading eyebrow="Recognition" title="Publication & awards" />
        <PublicationCard />
        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal as="figure" className="overflow-hidden rounded-[14px] border border-line bg-surface">
            <Image
              src="/img/nrc-2026-ceremony.webp"
              alt="Our team receiving the National Robotics Championship 2026 champion award on stage"
              width={1600}
              height={1067}
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-sm text-muted">Receiving the Line Follower championship at NRC 2026, IUBAT</figcaption>
          </Reveal>
          <AwardsList />
        </div>
      </Section>

      {/* ------------------------------------------------------------ About teaser + contact */}
      <Section>
        <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-line bg-surface p-8 max-md:p-6">
          <div>
            <h2 className="text-xl">Hardware and software, one engineer</h2>
            <p className="mt-1 text-muted">My story, skills, education and photos from competitions and events.</p>
          </div>
          <Link className="btn" href="/about/">
            About me <Icon name="arrow-right" />
          </Link>
        </Reveal>
        <ContactPanel />
      </Section>
    </>
  );
}
