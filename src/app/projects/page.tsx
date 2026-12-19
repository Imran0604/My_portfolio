import type { Metadata } from "next";
import { Suspense } from "react";
import { StaticProjectGrid, UrlProjectGrid } from "@/components/projects";
import { BackLink } from "@/components/sections";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "All robotics, software and AI projects by Rasheduzzaman Imran, with case studies.",
};

const ordered = [...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

export default function ProjectsPage() {
  return (
    <div className="container-page">
      <div className="pt-16 pb-8">
        <BackLink href="/" label="Home" />
        <p className="eyebrow">Projects</p>
        <h1 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">All projects</h1>
        <p className="mt-3 max-w-[60ch] text-muted">
          Robotics builds, production web platforms and AI work. Projects with a case study explain the problem, my role, how it
          works and the outcome
        </p>
      </div>
      {/* The pre-rendered HTML shows every card; the interactive filter takes over in the browser. */}
      <Suspense fallback={<StaticProjectGrid projects={ordered} />}>
        <UrlProjectGrid projects={ordered} />
      </Suspense>
    </div>
  );
}
