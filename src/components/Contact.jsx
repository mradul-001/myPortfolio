import { useState } from "react";
import { ArrowRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { profile } from "../data/content";
import { Reveal } from "../hooks/useReveal";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-night text-snow">
      <div className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />
      <div className="page relative pt-20 pb-24 sm:pt-28 sm:pb-32">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-accent">Contact</p>
          <h2 className="display mt-4 text-[48px] leading-[1.02] sm:text-[64px]">
            Thanks for scrolling this far.
            <br />
            <span className="text-accent">Let's talk.</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-accent">
              Send an email
              <ArrowRight className="h-4 w-4" />
            </a>
            <button onClick={copy} className="btn-ghost-dark font-mono !font-normal">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : profile.email}
            </button>
          </div>
        </Reveal>
      </div>

      <div className="page relative flex flex-col justify-between gap-4 border-t border-line py-8 text-sm text-mist/60 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-snow">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-snow">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Contact;
