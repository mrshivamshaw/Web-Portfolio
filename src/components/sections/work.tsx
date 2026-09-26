import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectStack } from "@/components/project-stack";
import { SectionHeading } from "@/components/section-heading";

export function Work() {
  return (
    <section id="work" className="container-x scroll-mt-20 pt-24 md:pb-12" aria-labelledby="work-title">
      <SectionHeading
        index="01"
        id="work-title"
        title="Selected work"
        description="AI- and backend-heavy builds — from prompt to production, problem → system → interface."
      />
      <ProjectStack projects={projects} />
      <a
        href={site.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Open GitHub ↗"
        className="group mt-10 flex items-center justify-between gap-6 border-y border-line py-8 md:mt-0"
      >
        <span className="label">More</span>
        <span className="flex-1 text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-4xl">
          60+ more repositories on GitHub
        </span>
        <span className="text-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:text-4xl" aria-hidden>
          ↗
        </span>
      </a>
    </section>
  );
}
