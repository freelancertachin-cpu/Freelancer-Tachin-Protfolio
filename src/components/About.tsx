import { ABOUT, FACTS, PROFILE, UI, type Lang } from "../content";
import Orbit from "./Orbit";
import Skills from "./Skills";
import { Card, Reveal, Section } from "./ui";

/** Sections 01 (about) and 02 (skills). */
export default function About({ lang }: { lang: Lang }) {
  return (
    <>
      <Section id="about" index={1} label={UI.about[lang]} title={lang === "bn" ? "আমার" : "About"} accent={lang === "bn" ? "সম্পর্কে" : "me"}>
        <div className="split">
          <Reveal><Orbit photo={PROFILE.orbitPhoto} alt={UI.portraitAlt[lang]} /></Reveal>
          <div>
            <Reveal>{ABOUT.map((p) => <p className="body" key={p.en}>{p[lang]}</p>)}</Reveal>
            <dl className="facts">
              {FACTS.map((f, i) => <Card key={f.label.en} delay={i * 60}><dt>{f.label[lang]}</dt><dd>{f.value[lang]}</dd></Card>)}
            </dl>
          </div>
        </div>
      </Section>

      <Skills lang={lang} />
    </>
  );
}
