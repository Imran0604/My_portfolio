import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, Tilt } from "@/components/motion";
import { Gallery } from "@/components/projects";
import { BackLink, ContactPanel, EducationList, Section, SectionHeading, SkillsGrid } from "@/components/sections";
import { gallery } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, skills, education and photos of Rasheduzzaman Imran, Robotics & Software Engineer.",
};

export default function AboutPage() {
  return (
    <>
      <div className="container-page grid items-center gap-12 pt-16 pb-24 md:grid-cols-[1.4fr_1fr] max-sm:pb-16">
        <div>
          <BackLink href="/" label="Home" />
          <p className="eyebrow">About</p>
          <h1 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">Hardware and software, one engineer</h1>
          <div className="mt-6 grid max-w-[62ch] gap-4 text-lg text-muted">
            <p>
              I&apos;m an Information &amp; Communication Engineering graduate from{" "}
              <strong className="font-medium text-fg">Bangladesh University of Professionals</strong>. My work sits where software
              meets hardware: I&apos;ve led robotics teams from first prototype to a <strong className="font-medium text-fg">national title</strong>{" "}
              and to <strong className="font-medium text-fg">paid client deployments</strong>, and I build the web platforms and AI tools
              that sit around them.
            </p>
            <p>
              What I care about is systems that keep working after the demo — tested over many cycles, documented, and handed over
              cleanly. That habit comes from commissioning machines people actually rely on.
            </p>
            <p>
              As President of the BUP Robotics Club I ran a national competition, managed a budget and mentored new members. Away from
              the bench I&apos;ve captained Dhaka Division age-group cricket teams (U-16, U-18), and I like cycling and travelling.
            </p>
          </div>
        </div>
        <Reveal tilt className="w-full max-w-[360px] justify-self-end max-md:justify-self-start">
          <Tilt max={8}>
            <Image
              src="/img/circuit-clash.webp"
              alt="Speaking at the Circuit Clash 1.0 closing ceremony"
              width={1400}
              height={1865}
              className="aspect-[4/5] w-full rounded-[14px] border border-line object-cover object-[center_85%]"
            />
          </Tilt>
        </Reveal>
      </div>

      <Section id="gallery">
        <SectionHeading eyebrow="Gallery" title="Competitions, events and the team" lede="Click a photo to see it larger" />
        <Gallery photos={gallery} />
      </Section>

      <Section id="skills">
        <SectionHeading eyebrow="Skills" title="What I work with" lede="Grouped by how I use them. Every item here appears in a project." />
        <SkillsGrid />
      </Section>

      <Section id="education">
        <SectionHeading eyebrow="Education" title="Education" />
        <EducationList />
      </Section>

      <Section>
        <ContactPanel />
      </Section>
    </>
  );
}
