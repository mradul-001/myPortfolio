import { skills } from "../data/content";
import Section from "./Section";
import { Reveal } from "../hooks/useReveal";

function Skills() {
  return (
    <Section id="skills" label="Toolkit" title="Skills">
      <Reveal>
        <ul className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((s) => (
            <li
              key={s.name}
              className="group flex items-center gap-3 border-b border-r border-rule bg-card/40 px-5 py-5 transition-colors hover:bg-card"
            >
              <img src={s.icon} alt="" className="h-6 w-6 transition [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0" />
              <span className="text-[15px] font-semibold text-ink">{s.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

export default Skills;
