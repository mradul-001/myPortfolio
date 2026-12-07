// Hero graphic: a terminal that types `whoami` and prints a short profile.
// The rows live in content.js (`whoami.rows`), so editing that file updates the terminal.
import { useEffect, useState } from "react";
import { whoami } from "../data/content";

const COMMAND = "whoami --verbose";

const rows = whoami.rows;

function useTyping(rows) {
  const reduced =
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(reduced ? COMMAND.length : 0);
  const [shown, setShown] = useState(reduced ? rows.length : 0);

  useEffect(() => {
    if (reduced) return;
    if (typed < COMMAND.length) {
      const t = setTimeout(() => setTyped(typed + 1), typed === 0 ? 600 : 55 + Math.random() * 60);
      return () => clearTimeout(t);
    }
    if (shown < rows.length) {
      const t = setTimeout(() => setShown(shown + 1), shown === 0 ? 350 : 110);
      return () => clearTimeout(t);
    }
  }, [typed, shown, rows.length, reduced]);

  return [typed, shown];
}

function Whoami() {
  const [typed, shown] = useTyping(rows);
  const done = shown === rows.length;

  return (
    <div className="window hidden w-full lg:block max-w-[640px] justify-self-center lg:justify-self-end" aria-label="Profile summary">
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#191917] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="mx-auto font-mono text-[11px] text-mist/60">{whoami.host} — zsh</span>
      </div>

      <div className="bg-[#161615] px-5 py-5 font-mono text-[12.5px] leading-[1.85]">
        <p className="text-snow">
          <span className="text-accent">❯</span> <span className="text-mist/60">~</span> {COMMAND.slice(0, typed)}
          {typed < COMMAND.length && <span className="caret ml-0.5 inline-block h-[15px] w-[7px] translate-y-[3px] bg-snow" />}
        </p>

        <dl className="mt-3 grid grid-cols-[4.75rem_1fr] gap-x-3">
          {rows.map(([k, v, sub], i) => (
            <div
              key={`${k}-${v}`}
              className={`contents transition-opacity duration-300 motion-reduce:transition-none ${
                i < shown ? "opacity-100" : "opacity-0"
              }`}
            >
              <dt className={`text-mist/50 ${i < shown ? "" : "invisible"}`}>{k}</dt>
              <dd className={`min-w-0 ${i < shown ? "" : "invisible"}`}>
                {sub ? (
                  <>
                    <span className="inline-block w-[5ch] text-snow/90">{v}</span>
                    <span className="text-mist/50"> · {sub}</span>
                  </>
                ) : (
                  <span className={k === "name" ? "text-accent" : "text-snow/90"}>{v}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <p className={`mt-3 text-snow ${done ? "" : "invisible"}`}>
          <span className="text-accent">❯</span> <span className="text-mist/60">~</span>{" "}
          <span className="caret inline-block h-[15px] w-[7px] translate-y-[3px] bg-snow" />
        </p>
      </div>
    </div>
  );
}

export default Whoami;
