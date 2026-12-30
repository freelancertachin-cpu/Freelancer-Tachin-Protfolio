import { useState, type CSSProperties } from "react";
import { SKILLS, UI, type Lang } from "../content";
import Icon from "./Icon";
import { Reveal, Section } from "./ui";

/** Section 02: one dashed heading and one moving rail of logos per category. */
export default function Skills({ lang }: { lang: Lang }) {
  const [still, setStill] = useState(false);
  const bn = lang === "bn";
  return (
    <Section id="skills" index={2} label={UI.skillsNav[lang]} title={bn ? "দক্ষতা ও" : "Skills and"} accent={bn ? "পারদর্শিতা" : "expertise"}>
      <button type="button" className="rail-toggle" aria-pressed={still} onClick={() => setStill(!still)}>
        {still ? (bn ? "অ্যানিমেশন চালু করুন" : "Animate rows") : (bn ? "সব একসাথে দেখুন" : "Show all at once")}
      </button>
      {SKILLS.map((g, row) => {
        const copy = Array.from({ length: Math.ceil(12 / g.items.length) }, () => g.items).flat();
        return (
          <Reveal key={g.id} className="skill-group">
            <h3 className="group-title"><span><Icon name={g.icon} />{g.group[lang]}</span></h3>
            <div className={`rail ${still ? "still" : ""} ${row % 2 ? "reverse" : ""}`} style={{ "--duration": `${copy.length * 3.4}s` } as CSSProperties}>
              <div className="track">
                {[0, 1].map((half) => (
                  <ul key={half} aria-hidden={half === 1 ? true : undefined}>
                    {copy.map(([name, icon], i) => (
                      // Repeats only exist to fill the loop.
                      <li key={name + i} className={i >= g.items.length ? "repeat" : undefined} aria-hidden={i >= g.items.length ? true : undefined}>
                        <Icon name={icon} brand />{name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </Section>
  );
}
