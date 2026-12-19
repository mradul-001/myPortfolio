import { Reveal } from "../hooks/useReveal";
import { ExternalArrow } from "./icons";
import { projects } from "../data/content";

function Projects() {
  return (
    <section className="block pad" id="projects">
      <Reveal className="head">
        <h2>Projects</h2>
      </Reveal>
      <div className="cols">
        {projects.map((p) => (
          <Reveal as="a" key={p.name} href={p.url} target="_blank" rel="noreferrer">
            <div className="l">
              <span className="nm">
                {p.name}
                <ExternalArrow />
              </span>
              <span className="kind">{p.kind}</span>
            </div>
            <div className="r">
              <p>{p.text}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
