import { useEffect, useRef, useState } from "react";

// Becomes true once the element scrolls into view, and stays true.
export function useReveal() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, inView];
}

// Fades and rises into place the first time it scrolls into view.
export function Reveal({ as = "div", className = "", children, ...rest }) {
  const Tag = as;
  const [ref, inView] = useReveal();
  return (
    <Tag ref={ref} className={`rv ${inView ? "in" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
