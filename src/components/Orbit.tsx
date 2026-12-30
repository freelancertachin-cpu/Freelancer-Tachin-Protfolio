import type { CSSProperties } from "react";
import type { IconName } from "../icons";
import Icon from "./Icon";

const RING: [string, IconName][] = [["React", "react"], ["TypeScript", "typescript"], ["Node.js", "nodejs"], ["Express", "express"], ["Gemini", "gemini"], ["Meta", "meta"], ["Google Sheets", "sheets"], ["Tailwind CSS", "tailwind"]];

/** The portrait with the working stack circling it. Hover or focus pauses the ring. */
export default function Orbit({ photo, alt }: { photo: { src: string; srcSet: string; width: number; height: number }; alt: string }) {
  return (
    <div className="orbit">
      <img className="orbit-photo" {...photo} sizes="190px" alt={alt} />
      <span className="orbit-track" aria-hidden="true" />
      <ul className="orbit-ring">
        {RING.map(([name, icon], i) => (
          <li key={name} style={{ "--a": `${(360 / RING.length) * i}deg` } as CSSProperties}>
            <span className="orbit-tile">
              <button type="button" aria-label={name}><Icon name={icon} brand /><span className="tip" aria-hidden="true">{name}</span></button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
