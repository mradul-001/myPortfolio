import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, projects } from "../data/content";
import { Reveal } from "../hooks/useReveal";
import Section from "./Section";

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid border-l border-t border-dashed border-ink/35 md:grid-cols-2">
        {projects.map((p, i) => {
          const [name, ...rest] = p.title.split(": ");
          return (
            <Reveal
              key={p.title}
              delay={(i % 2) * 100}
              className="group flex flex-col border-b border-r border-dashed border-ink/35 bg-[#f3f1eb] p-7 transition-colors hover:bg-card sm:p-9 pb-10 sm:pb-14"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-accentdeep">{p.label}</p>
                <p className="eyebrow text-faint">{String(i + 1).padStart(2, "0")}</p>
              </div>

              <h3 className="display mt-7 text-[28px] leading-[1.1] text-ink">{name}</h3>
              {rest.length > 0 && <p className="mt-1.5 text-[15px] font-medium text-ink">{rest.join(": ")}</p>}
              <p className="mt-4 text-[15.5px] leading-[1.65] text-muted">{p.text}</p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <a href={p.href} target="_blank" rel="noreferrer" aria-label={`${name}: ${p.linkLabel}`} className="link-accent">
                  Learn More
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>

      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="group mt-10 flex items-center justify-between rounded-md border border-rule bg-card px-6 py-5 transition-colors hover:border-ink/30"
      >
        <span className="display text-xl text-ink">More on GitHub</span>
        <ArrowRight className="h-5 w-5 text-accentdeep transition-transform group-hover:translate-x-1" />
      </a>
    </Section>
  );
}

export default Projects;
