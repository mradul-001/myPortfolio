import { useRef } from "react";

// Round button that leans toward the cursor and fills on hover.
function Magnet({ children, ...rest }) {
  const btn = useRef(null);
  const label = useRef(null);

  const onMove = (e) => {
    const b = btn.current;
    const r = b.getBoundingClientRect();
    const dx = e.clientX - r.left - r.width / 2;
    const dy = e.clientY - r.top - r.height / 2;
    b.style.translate = `${dx * 0.3}px ${dy * 0.3}px`;
    label.current.style.translate = `${dx * 0.15}px ${dy * 0.15}px`;
  };
  const onLeave = () => {
    btn.current.style.translate = "";
    label.current.style.translate = "";
  };

  return (
    <a ref={btn} className="magnet" onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      <span ref={label}>{children}</span>
    </a>
  );
}

export default Magnet;
