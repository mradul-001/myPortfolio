import { Reveal } from "../hooks/useReveal";

// Section heading in Resin's style: mono label, then a large tight heading.
function Section({ id, label, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`page py-20 sm:py-28 ${className}`}>
      <Reveal className="max-w-2xl">
        {label && <p className="eyebrow mb-3 text-accentdeep">{label}</p>}
        <h2 className="display text-4xl leading-[1.05] text-ink sm:text-[44px]">{title}</h2>
        {intro && <p className="mt-4 text-[17px] leading-relaxed text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export default Section;
