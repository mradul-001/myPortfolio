import { Reveal } from "../hooks/useReveal";
import { intro } from "../data/content";

function Intro() {
  return (
    <section className="intro pad">
      <Reveal as="p" className="lead">
        {intro.lead[0]}
        <br />
        {intro.lead[1]}
      </Reveal>
      <Reveal as="p" className="side">
        {intro.side}
      </Reveal>
    </section>
  );
}

export default Intro;
