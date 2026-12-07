import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import resume from "../assets/resume.pdf";
import { profile } from "../data/content";

function Nav() {
  // Dark glass over the dark hero and footer, light frosted glass over the cream body.
  const [onDark, setOnDark] = useState(true);
  useEffect(() => {
    const check = () => {
      const y = 32;
      const over = (id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top <= y && r.bottom >= y;
      };
      setOnDark(over("top") || over("contact"));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const glass = onDark
    ? "border-white/15 bg-night/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
    : "border-ink/10 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_30px_rgba(23,26,23,0.06)]";
  const strong = onDark ? "text-snow" : "text-ink";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-[1.8] transition-colors duration-300 ${glass}`}
    >
      <nav className="page flex h-16 items-center justify-between">
        <a href="#top" className={`display text-[19px] tracking-tight transition-colors ${strong}`}>
          {profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-7">
          <a href="#contact" className={`hidden text-sm font-medium transition-colors sm:inline ${strong}`}>
            Contact
          </a>
          <a href={resume} target="_blank" rel="noreferrer" className="btn-accent !py-2">
            Resume
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
