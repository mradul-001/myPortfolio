import { achievements } from "../data/content";
import Section from "./Section";
import { Reveal } from "../hooks/useReveal";

function Achievements() {
  return (
    <Section id="achievements" label="Recognition" title="Achievements">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 80} className="flex flex-col rounded-md border border-rule bg-card p-6">
            <span className="eyebrow text-faint">{a.year}</span>
            <h3 className="display mt-6 text-[21px] text-ink">{a.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.detail}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Achievements;
