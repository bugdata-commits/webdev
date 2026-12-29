import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/site/ProjectCard";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { WORK } from "@/lib/site";

export default function WorkGrid({ limit, showHead = true, showAllLink = true }) {
  const projects = limit ? WORK.slice(0, limit) : WORK;

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        {showHead ? (
          <SectionHead
            label="Our work"
            title={
              <>
                Built for real
                <br />
                <span className="text-[hsl(var(--paper))]/40">business needs.</span>
              </>
            }
            body="Client websites and live products, explained plainly. Concepts are shown separately from work that is actually running."
          />
        ) : null}

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {showAllLink && limit ? (
          <div className="mt-10">
            <Link
              to="/work"
              className="group inline-flex items-center gap-3 border border-[hsl(var(--paper))]/20 px-5 py-3 text-[hsl(var(--paper))] transition-colors hover:border-[hsl(var(--mint))] hover:text-[hsl(var(--mint))]"
            >
              <span className="bd-mono text-[10px]">Explore all work</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}