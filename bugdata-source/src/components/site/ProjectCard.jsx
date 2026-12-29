import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";

function ConceptPanel({ title }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[hsl(var(--ink))]">
      <div className="bd-grid-lines absolute inset-0 opacity-70" />
      <div className="relative flex flex-col items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center border border-[hsl(var(--mint))]/40">
          <span className="h-2 w-2 bg-[hsl(var(--mint))]" />
        </span>
        <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/40">Concept / not launched</span>
        <span className="text-sm font-medium text-[hsl(var(--paper))]/70">{title}</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const isExternal = project.href.startsWith("http");
  const linkClass =
    "bd-mono mt-6 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/50 transition-colors hover:text-[hsl(var(--mint))]";

  return (
    <article className="group flex h-full flex-col border border-[hsl(var(--paper))]/12 bg-white/[0.015] transition-colors hover:border-[hsl(var(--paper))]/25">
      <div className="aspect-[16/10] overflow-hidden border-b border-[hsl(var(--paper))]/10">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} website preview`}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <ConceptPanel title={project.title} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="bd-mono text-[9px] text-[hsl(var(--mint))]">{project.tag}</span>
          <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">{project.sector}</span>
        </div>
        <h3 className="mt-4 text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{project.blurb}</p>
        {isExternal ? (
          <a href={project.href} target="_blank" rel="noreferrer" className={linkClass}>
            {project.linkLabel}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <Link to={project.href} className={linkClass}>
            {project.linkLabel}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        )}
      </div>
    </article>
  );
}