import { useEffect, useRef, useState } from "react";
import { CERTIFICATES, UI, type Lang } from "../content";
import { Card, Placeholder } from "./ui";

export default function Certificates({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const list = CERTIFICATES;
  const shown = list.find((c) => c.id === open);
  useEffect(() => { if (shown && !dialog.current!.open) dialog.current!.showModal(); }, [shown]);

  if (!list.length) return <Placeholder text={UI.phCertificates[lang]} />;

  return (
    <>
      <div className="grid three">
        {list.map((c, i) => (
          <Card key={c.id} delay={i * 60}>
            <button type="button" className="cert-thumb" onClick={() => setOpen(c.id)} aria-label={`${lang === "bn" ? "বড় করে দেখুন" : "View certificate"}: ${c.title[lang]}`}>
              <img src={c.image} alt="" loading="lazy" width={1200} height={800} />
            </button>
            <h3>{c.title[lang]}</h3>
            <p className="accent-text">{c.issuer} · {c.year}</p>
            <p className="muted">{c.about[lang]}</p>
          </Card>
        ))}
      </div>
      <dialog ref={dialog} className="dialog cert-dialog" onClose={() => setOpen("")} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-label={shown?.title[lang]}>
        {shown && (
          <div className="dialog-body">
            <img src={shown.image} alt={`${shown.title[lang]}, ${shown.issuer}`} />
            <button type="button" className="button outline" onClick={() => dialog.current!.close()}>{UI.close[lang]}</button>
          </div>
        )}
      </dialog>
    </>
  );
}
