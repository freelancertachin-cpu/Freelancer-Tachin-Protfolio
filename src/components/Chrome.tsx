import { useEffect, useState } from "react";
import Brand from "./Brand";
import Icon from "./Icon";

/** Signature intro, once per visit. Click to skip. */
export function Intro() {
  const [show, setShow] = useState(() => {
    try {
      if (sessionStorage.getItem("intro") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      sessionStorage.setItem("intro", "1");
    } catch { /* storage blocked: still show */ }
    return true;
  });
  useEffect(() => { if (show) { const t = setTimeout(() => setShow(false), 1900); return () => clearTimeout(t); } }, [show]);
  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true" onClick={() => setShow(false)}>
      <Brand />
    </div>
  );
}

export function ScrollTools({ label }: { label: string }) {
  const [state, setState] = useState({ p: 0, far: false });
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setState({ p: max > 0 ? scrollY / max : 0, far: scrollY > 700 });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${state.p})` }} aria-hidden="true" />
      {state.far && <button type="button" className="to-top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label={label} title={label}><Icon name="up" /></button>}
    </>
  );
}

