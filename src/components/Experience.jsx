import { Reveal } from "../hooks/useReveal";
import { ExternalArrow } from "./icons";
import { experience } from "../data/content";

function Experience() {
  return (
    <section className="block pad" id="experience">
      <Reveal className="head">
        <h2>Experience</h2>
      </Reveal>
      <div className="rows">
        {experience.map((e) => (
          <Reveal as="a" className="row" key={e.company} href={e.url} target="_blank" rel="noreferrer">
            <div className="top">
              <span className="t">
                <img src={e.logo} alt="" className={e.padLogo ? "pad-logo" : ""} />
                {e.company}
                <ExternalArrow />
              </span>
              <span className="meta">{e.role}</span>
            </div>
            <div className="more">
              <div>
                <p>{e.text}</p>
                <div className="tags">
                  {e.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
