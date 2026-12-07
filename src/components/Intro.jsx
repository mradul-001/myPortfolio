import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import resume from "../assets/resume.pdf";
import { profile } from "../data/content";
import Whoami from "./Whoami";

function Intro() {
  const [first, ...rest] = profile.name.split(" ");
  const socials = [
    { label: "GitHub", href: profile.github, icon: <Github className="h-5 w-5" strokeWidth={1.6} /> },
    { label: "LinkedIn", href: profile.linkedin, icon: <Linkedin className="h-5 w-5" strokeWidth={1.6} /> },
    { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" strokeWidth={1.6} /> },
  ];

  return (
    <section id="top" className="relative -mt-16 flex min-h-[100svh] flex-col pt-16 overflow-hidden bg-night text-snow">
      <div className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />

      <div className="page relative grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="display text-[52px] leading-[1.02] sm:text-[68px]">
            {first} {rest.join(" ")}
            <br />
            <span className="text-accent">{profile.role}</span>
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mist">{profile.line}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={resume} target="_blank" rel="noreferrer" className="btn-accent">
              <FileText className="h-4 w-4" />
              Resume
            </a>
            <a href="#contact" className="btn-ghost-dark">
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 flex gap-4">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="text-mist/70 transition-colors hover:text-accent"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <Whoami />
      </div>

    </section>
  );
}

export default Intro;
