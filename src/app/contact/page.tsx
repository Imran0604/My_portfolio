import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { ResumeMenu } from "@/components/interactive";
import { Reveal } from "@/components/motion";
import { BackLink, ContactPanel } from "@/components/sections";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rasheduzzaman Imran about Software, AI and Robotics Engineer roles.",
};

export default function ContactPage() {
  return (
    <div className="container-page pt-16">
      <BackLink href="/" label="Home" />
      <ContactPanel heading="Let's build something that works outside the demo" />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <Reveal delay={0} className="rounded-[14px] border border-line bg-surface p-6">
          <h2 className="mb-1 text-base">Roles I&apos;m looking for</h2>
          <p className="text-sm text-muted">Software Engineer, AI Engineer and Robotics Engineer.</p>
        </Reveal>
        <Reveal delay={60} className="rounded-[14px] border border-line bg-surface p-6">
          <h2 className="mb-1 text-base">Résumé</h2>
          <p className="mb-4 text-sm text-muted">Two versions, one page each, tailored to the role.</p>
          <ResumeMenu />
        </Reveal>
        <Reveal delay={120} className="rounded-[14px] border border-line bg-surface p-6">
          <h2 className="mb-1 text-base">Elsewhere</h2>
          <p className="grid gap-1 text-sm">
            <a className="link-quiet inline-flex min-h-8 items-center gap-2" href={site.github} target="_blank" rel="noopener"><Icon name="github" />github.com/Imran0604</a>
            <a className="link-quiet inline-flex min-h-8 items-center gap-2" href={site.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" />LinkedIn profile</a>
          </p>
        </Reveal>
      </div>
    </div>
  );
}
