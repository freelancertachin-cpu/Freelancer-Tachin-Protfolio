import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { PROFILE, SHOW_PLACEHOLDERS, SOCIALS } from "../content";
import Icon from "./Icon";

/** Layout wrapper for a block inside a section. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function Section({ id, index, label, title, accent, children }: {
  id: string; index: number; label: string; title: string; accent: string; children: ReactNode;
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Reveal className="section-head">
          <div className="title-row">
            <h2 id={`${id}-title`}>{title} {accent}</h2>
            <img className="mascot" src={PROFILE.avatarHead} alt="" width={56} height={56} />
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Card({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal className={`cell ${className}`}>
      <div className="card">{children}</div>
    </Reveal>
  );
}

export const Placeholder = ({ text }: { text: string }) => (SHOW_PLACEHOLDERS ? <p className="placeholder">{text}</p> : null);

export const Socials = () => (
  <ul className="socials">
    {SOCIALS.map((x) => (
      <li key={x.name}><a href={x.link} target="_blank" rel="noopener noreferrer" aria-label={x.name} title={x.name}><Icon name={x.icon} brand /></a></li>
    ))}
  </ul>
);
