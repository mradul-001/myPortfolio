import Magnet from "./Magnet";
import { Reveal } from "../hooks/useReveal";
import { ExternalArrow } from "./icons";
import { profile } from "../data/content";

const links = [
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
  ["Resume", profile.resume],
];

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <Reveal as="h2">Let’s build something together</Reveal>
      <div className="bar">
        <Magnet href={`mailto:${profile.email}`}>Get in touch</Magnet>
      </div>
      <div className="chips">
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label}
            <ExternalArrow />
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
