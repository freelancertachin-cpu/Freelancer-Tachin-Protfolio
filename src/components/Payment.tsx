import { useEffect, useRef, useState, type FormEvent } from "react";
import { PROFILE, UI, type Lang } from "../content";
import { money, openWhatsApp, totals, type Item } from "../lib";

const METHODS = ["bKash", "Nagad", "Rocket"] as const;

export default function Payment({ lang, items, onBack }: { lang: Lang; items: Item[]; onBack: () => void }) {
  const [method, setMethod] = useState<(typeof METHODS)[number]>("bKash");
  const [txn, setTxn] = useState("");
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const sum = totals(items);
  const badTxn = txn.trim().length < 6;

  useEffect(() => { window.scrollTo(0, 0); title.current?.focus(); }, []);

  const copy = (value: string) =>
    navigator.clipboard?.writeText(value).then(() => setCopied(value)).catch(() => setCopied(""));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (badTxn) return;
    openWhatsApp([
      "Hello Tachin, I have sent payment for:",
      ...items.map((i) => `- ${i.name} (${money(i.bdt)})`),
      `Total: ${money(sum.bdt)} BDT / $${sum.usd}`,
      `Method: ${method} (Send Money)`,
      `Transaction ID: ${txn.trim()}`,
      "Please verify and confirm my order.",
    ].join("\n"));
  };

  const copyRow = (value: string, shown: string, label: string) => (
    <span className="copy-row">
      <strong>{shown}</strong>
      <button type="button" className="button small" onClick={() => copy(value)}>{copied === value ? UI.copied[lang] : label}</button>
    </span>
  );

  return (
    <div className="wrap narrow section payment">
      <button type="button" className="link strong" onClick={onBack}>← {UI.back[lang]}</button>
      <h1 className="page-title" ref={title} tabIndex={-1}>{UI.payment[lang]}</h1>

      <ul className="rows summary">
        {items.map((i) => <li key={i.id}><span>{i.name}</span><span>{money(i.bdt)}</span></li>)}
        <li className="total"><span>{UI.total[lang]}</span><span>{money(sum.bdt)} <small>${sum.usd}</small></span></li>
      </ul>

      <fieldset>
        <legend>{UI.method[lang]}</legend>
        <div className="chips">
          {METHODS.map((m) => (
            <label key={m} className="chip">
              <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />
              <span>{m}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <ol className="steps">
        <li>{UI.step1[lang]}</li>
        <li>{UI.step2[lang]} {copyRow(PROFILE.paymentNumber, PROFILE.paymentNumber, UI.copyNumber[lang])}</li>
        <li>{UI.step3[lang]} {copyRow(String(sum.bdt), money(sum.bdt), UI.copyAmount[lang])}</li>
        <li>{UI.step4[lang]}</li>
      </ol>
      <p className="warning">{UI.pinWarning[lang]}</p>

      <form className="form" onSubmit={submit} noValidate>
        <label>{UI.txn[lang]}
          <input value={txn} onChange={(e) => setTxn(e.target.value)} autoComplete="off" aria-invalid={tried && badTxn} />
          {tried && badTxn && <span className="error" role="alert">{UI.txnError[lang]}</span>}
        </label>
        <button type="submit" className="button primary">{UI.sendPayment[lang]}</button>
        <p className="note">{UI.payNote[lang]}</p>
      </form>
    </div>
  );
}
