import Magnet from "./Magnet";
import { credits, headline, profile } from "../data/content";

function Hero() {
  return (
    <section className="hero pad" id="top">
      <h1 className="big">
        {headline.map((line) => (
          <span className="ln" key={line}>
            <span>{line}</span>
          </span>
        ))}
      </h1>
      <div className="credits">
        <div className="who">
          <span>{profile.name}</span>
        </div>
        {credits.map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <span>{value}</span>
          </div>
        ))}
      </div>
      <Magnet href={profile.resume} target="_blank" rel="noreferrer">
        Resume
      </Magnet>
    </section>
  );
}

export default Hero;
