import { CASE_STUDIES, EDUCATION, EXPERIENCE, TESTIMONIALS, TIMELINE, UI, type Lang } from "../content";
import Certificates from "./Certificates";
import { Card, Placeholder, Reveal, Section } from "./ui";

const t = (lang: Lang, en: string, bn: string) => (lang === "bn" ? bn : en);

/** Case studies, experience, timeline, education, certificates and testimonials (sections 05–10). */
export default function Journey({ lang }: { lang: Lang }) {
  return (
    <>
      <Section id="case-studies" index={5} label={UI.cases[lang]} title={t(lang, "Behind the", "কাজের")} accent={t(lang, "work", "পেছনের গল্প")}>
        {CASE_STUDIES.map((c) => (
          <Card key={c.title}>
            <h3>{c.title}</h3>
            <div className="grid three brief">
              {(["challenge", "approach", "outcome"] as const).map((k) => <div key={k}><p className="eyebrow">{UI[k][lang]}</p><p className="muted">{c[k][lang]}</p></div>)}
            </div>
          </Card>
        ))}
        <Placeholder text={UI.phCases[lang]} />
      </Section>

      <Section id="experience" index={6} label={UI.experience[lang]} title={t(lang, "Professional", "পেশাগত")} accent={t(lang, "experience", "অভিজ্ঞতা")}>
        <ol className="spine">
          {EXPERIENCE.map((e) => (
            <li key={e.place.en}>
              <Card>
                <p className="eyebrow">{e.period[lang]}</p>
                <h3>{e.role[lang]}</h3>
                <p className="accent-text">{e.place[lang]}</p>
                <p className="muted">{e.points[lang]}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="timeline" index={7} label={UI.timeline[lang]} title={t(lang, "Career", "ক্যারিয়ার")} accent={t(lang, "timeline", "টাইমলাইন")}>
        {TIMELINE.length > 0 && <ol className="spine">{TIMELINE.map((x) => <li key={x.year + x.title.en}><Reveal><p className="eyebrow">{x.year}</p><p>{x.title[lang]}</p></Reveal></li>)}</ol>}
        {TIMELINE.length === 0 && <Placeholder text={UI.phTimeline[lang]} />}
      </Section>

      <Section id="education" index={8} label={UI.education[lang]} title={t(lang, "Learning and", "পড়াশোনা ও")} accent={t(lang, "education", "শিক্ষা")}>
        <div className="grid three">{EDUCATION.map((e) => <Card key={e.title}><h3>{e.title}</h3><p className="muted">{e.place[lang]}{e.period && ` · ${e.period}`}</p></Card>)}</div>
        {EDUCATION.length === 0 && <Placeholder text={UI.phEducation[lang]} />}
      </Section>

      <Section id="certificates" index={9} label={UI.certificates[lang]} title={t(lang, "Certificates and", "সার্টিফিকেট ও")} accent={t(lang, "achievements", "অর্জন")}>
        <Certificates lang={lang} />
      </Section>

      <Section id="testimonials" index={10} label={UI.clients[lang]} title={t(lang, "What clients", "ক্লায়েন্টরা")} accent={t(lang, "say", "যা বলেন")}>
        <div className="grid three">{TESTIMONIALS.map((q) => <Card key={q.quote}><blockquote>{q.quote}</blockquote><p className="muted">{q.author}, {q.context}</p></Card>)}</div>
        {TESTIMONIALS.length === 0 && <Placeholder text={UI.phClients[lang]} />}
      </Section>
    </>
  );
}
