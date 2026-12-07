import { experience } from "../data/content";
import { Reveal } from "../hooks/useReveal";
import Section from "./Section";

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid border-l border-t border-dashed border-ink/35 md:grid-cols-2">
        {experience.map((e, i) => (
          <Reveal
            key={e.company}
            delay={i * 100}
            className="flex flex-col border-b border-r border-dashed border-ink/35 bg-[#f3f1eb] p-7 transition-colors hover:bg-card sm:p-9 pb-10 sm:pb-14"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-accentdeep">{e.label}</p>
              <p className="eyebrow text-faint">{e.when}</p>
            </div>

            <div className="mt-7 flex items-center gap-3.5">
              <img src={e.logo} alt="" className="h-10 w-10 rounded-lg ring-1 ring-rule" />
              <h3 className="display text-[28px] leading-none text-ink">{e.company}</h3>
            </div>

            <ul className="mt-6 space-y-3 text-[15.5px] leading-[1.65] text-muted">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accentdeep" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Experience;
