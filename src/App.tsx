import { useEffect, useState } from "react";
import { ESTIMATE_ADDONS, ESTIMATE_BASES, SERVICES, UI, type Lang } from "./content";
import { money, openWhatsApp, readPref, totals, writePref, type Item } from "./lib";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Footer from "./components/Footer";
import { Intro, ScrollTools } from "./components/Chrome";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Payment from "./components/Payment";

/** Turns a selected id (service or website estimate) into a priced line item. */
function toItem(id: string, lang: Lang): Item {
  const service = SERVICES.find((s) => s.id === id);
  if (service) return { id, name: service.name[lang], bdt: service.bdt, usd: service.usd };
  const [, baseId, addonIds] = id.split(":");
  const base = ESTIMATE_BASES.find((b) => b.id === baseId)!;
  const extras = ESTIMATE_ADDONS.filter((a) => addonIds.split(",").includes(a.id));
  const sum = totals([base, ...extras].map((x) => ({ id: x.id, name: "", bdt: x.bdt, usd: x.usd })));
  return { id, name: [base.name[lang], ...extras.map((a) => a.name[lang])].join(" + "), ...sum };
}

export default function App() {
  const lang: Lang = "en";
  const [dark, setDark] = useState(() => {
    const saved = readPref("portfolio_theme");
    return saved !== "light";
  });
  const [topic, setTopic] = useState(SERVICES[0].id);
  const [selection, setSelection] = useState<string[]>([]);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const items = selection.map((id) => toItem(id, lang));
  const paying = hash === "#pay" && items.length > 0;

  // Sections don't exist while the payment view is open, so scroll after they return.
  useEffect(() => {
    if (!paying && hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [paying]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (id: string) => setSelection((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  // Only one website estimate at a time.
  const addEstimate = (id: string) => setSelection((p) => [...p.filter((x) => !x.startsWith("estimate:")), id]);
  const sum = totals(items);
  const quote = (id: string) => { setTopic(id); document.getElementById("contact")?.scrollIntoView(); document.getElementById("f-name")?.focus({ preventScroll: true }); };

  return (
    <div id="top" className={items.length && !paying ? "has-bar" : undefined}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>{UI.skip[lang]}</a>
      <Intro />
      <ScrollTools label={UI.toTop[lang]} />
      <Header lang={lang} dark={dark}
        toggleTheme={() => { setDark(!dark); writePref("portfolio_theme", dark ? "light" : "dark"); }}
        onNavigate={() => { if (paying) setHash(""); }} />

      <main id="main" tabIndex={-1}>
        {paying ? (
          <Payment lang={lang} items={items} onBack={() => { window.location.hash = "services"; }} />
        ) : (
          <>
            <Hero lang={lang} />
            <About lang={lang} />
            <Services lang={lang} index={3} selection={selection} toggle={toggle} addEstimate={addEstimate} quote={quote} />
            <Projects lang={lang} index={4} />
            <Journey lang={lang} />
            <Contact lang={lang} index={11} topic={topic} setTopic={setTopic} />
          </>
        )}
      </main>

      {items.length > 0 && !paying && (
        <aside className="order-bar" aria-label="Order">
          <div className="wrap order-row">
            <p aria-live="polite">{items.length} {UI.selected[lang]} · <strong key={sum.bdt} className="tick">{money(sum.bdt)}</strong></p>
            <div className="order-actions">
              <button type="button" className="link" onClick={() => setSelection([])}>{UI.clear[lang]}</button>
              <button type="button" className="button small" onClick={() => openWhatsApp(
                ["Hello Tachin, I would like to order:", ...items.map((i) => `- ${i.name} (${money(i.bdt)})`), `Total: ${money(sum.bdt)}`].join("\n"),
              )}>{UI.sendOrder[lang]}</button>
              <a className="button small primary" href="#pay">{UI.pay[lang]}</a>
            </div>
          </div>
        </aside>
      )}

      <Footer lang={lang} />
    </div>
  );
}
