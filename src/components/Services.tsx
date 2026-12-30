import { useState } from "react";
import { ESTIMATE_ADDONS, ESTIMATE_BASES, QUOTE_SERVICES, SERVICES, UI, type Lang } from "../content";
import { money, totals } from "../lib";
import { Card, Section } from "./ui";

interface Props { lang: Lang; index: number; selection: string[]; toggle: (id: string) => void; addEstimate: (id: string) => void; quote: (id: string) => void }

export default function Services({ lang, index, selection, toggle, addEstimate, quote }: Props) {
  const [base, setBase] = useState(ESTIMATE_BASES[0].id);
  const [addons, setAddons] = useState<string[]>([]);
  const chosen = ESTIMATE_ADDONS.filter((a) => addons.includes(a.id));
  const estimateId = `estimate:${base}:${chosen.map((a) => a.id).join(",")}`;
  const sum = totals([ESTIMATE_BASES.find((b) => b.id === base)!, ...chosen].map((x) => ({ id: x.id, name: "", bdt: x.bdt, usd: x.usd })));

  return (
    <Section id="services" index={index} label={UI.services[lang]} title={lang === "bn" ? "যা আমি" : "What I"} accent={lang === "bn" ? "করি" : "offer"}>
      <p className="muted intro-text">{UI.servicesIntro[lang]}</p>
      <div className="grid three">
        {SERVICES.map((s, i) => {
          const on = selection.includes(s.id);
          return (
            <Card key={s.id} delay={(i % 3) * 60}>
              <h3>{s.name[lang]}</h3>
              <p className="price">{money(s.bdt)} <span>${s.usd}</span></p>
              <ul className="ticks">{s.features.map((f) => <li key={f.en}>{f[lang]}</li>)}</ul>
              <button type="button" className={on ? "button primary small" : "button outline small"} aria-pressed={on}
                aria-label={`${(on ? UI.added : UI.add)[lang]}: ${s.name[lang]}`} onClick={() => toggle(s.id)}>{(on ? UI.added : UI.add)[lang]}</button>
            </Card>
          );
        })}
      </div>

      <h3 className="sub">{UI.otherServices[lang]}</h3>
      <div className="grid four">
        {QUOTE_SERVICES.map((s, i) => (
          <Card key={s.id} delay={(i % 4) * 60}>
            <h4>{s.name[lang]}</h4>
            <p className="muted">{s.summary[lang]}</p>
            <button type="button" className="text-button" aria-label={`${UI.askQuote[lang]}: ${s.name[lang]}`} onClick={() => quote(s.id)}>{UI.askQuote[lang]} →</button>
          </Card>
        ))}
      </div>

      <details className="estimator">
        <summary>{UI.estimator[lang]}</summary>
        <div className="estimator-body">
          <fieldset>
            <legend>{UI.siteType[lang]}</legend>
            <div className="chips">
              {ESTIMATE_BASES.map((b) => (
                <label key={b.id} className="chip"><input type="radio" name="base" checked={base === b.id} onChange={() => setBase(b.id)} /><span>{b.name[lang]}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{UI.extras[lang]}</legend>
            <div className="chips">
              {ESTIMATE_ADDONS.map((a) => (
                <label key={a.id} className="chip">
                  <input type="checkbox" checked={addons.includes(a.id)} onChange={() => setAddons((p) => (p.includes(a.id) ? p.filter((x) => x !== a.id) : [...p, a.id]))} />
                  <span>{a.name[lang]} +{money(a.bdt)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="estimate-total">
            <p aria-live="polite">{UI.estimate[lang]} <strong key={sum.bdt} className="tick">{money(sum.bdt)}</strong> <span className="muted">${sum.usd}</span></p>
            <button type="button" className="button primary" disabled={selection.includes(estimateId)} onClick={() => addEstimate(estimateId)}>
              {(selection.includes(estimateId) ? UI.added : UI.addEstimate)[lang]}
            </button>
          </div>
        </div>
      </details>
    </Section>
  );
}
