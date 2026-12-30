import { useEffect, useRef, useState } from "react";
import { PROJECTS, STATUS, UI, type Lang, type Project, type Status } from "../content";
import Img from "./Img";
import { Card, Section } from "./ui";

export default function Projects({ lang, index }: { lang: Lang; index: number }) {
  const [filter, setFilter] = useState<Status | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const statuses = (Object.keys(STATUS) as Status[]).filter((s) => PROJECTS.some((p) => p.status === s));

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = (p: Project) => (
    <>
      {p.live && <a className="text-button" href={p.live} target="_blank" rel="noopener noreferrer">{(p.liveLabel ?? UI.live)[lang]} ↗</a>}
      {p.github && <a className="text-button" href={p.github} target="_blank" rel="noopener noreferrer">{UI.source[lang]} ↗</a>}
    </>
  );

  return (
    <Section id="projects" index={index} label={UI.projects[lang]} title={lang === "bn" ? "নির্বাচিত" : "Featured"} accent={lang === "bn" ? "প্রজেক্ট" : "projects"}>
      <div className="filters" role="group" aria-label={UI.projects[lang]}>
        {(["all", ...statuses] as const).map((s) => (
          <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}>{(s === "all" ? UI.all : STATUS[s])[lang]}</button>
        ))}
      </div>
      <div className="grid three">
        {PROJECTS.filter((p) => filter === "all" || p.status === filter).map((p, i) => (
          <Card key={p.id} className="project" delay={(i % 3) * 60}>
            <Img className={`cover c${i % 4}${p.logo ? " logo" : ""}${p.photo ? " photo" : ""}`} src={p.image} alt={p.title} fallback={p.title} />
            <p className={`status ${p.status}`}>{STATUS[p.status][lang]}</p>
            <h3>{p.title}</h3>
            <p className="muted">{p.summary ? p.summary[lang] : UI.noDetails[lang]}</p>
            {p.tech && <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
            <div className="card-actions">
              <button type="button" className="text-button strong" onClick={() => setOpen(p)} aria-label={`${UI.details[lang]}: ${p.title}`}>{UI.details[lang]} →</button>
              {links(p)}
            </div>
          </Card>
        ))}
      </div>

      {open && (
        <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <div className="dialog-body">
            <p className={`status ${open.status}`}>{STATUS[open.status][lang]}</p>
            <h3 id="dialog-title">{open.title}</h3>
            {open.kind && <p className="eyebrow">{open.kind[lang]}</p>}
            <p>{open.summary ? open.summary[lang] : UI.noDetails[lang]}</p>
            <dl>
              <dt>{UI.role[lang]}</dt><dd>{open.role ? open.role[lang] : UI.roleMissing[lang]}</dd>
              {open.tech && <><dt>{UI.builtWith[lang]}</dt><dd>{open.tech.join(", ")}</dd></>}
            </dl>
            {open.features && <><h4>{UI.features[lang]}</h4><ul className="ticks">{open.features.map((f) => <li key={f.en}>{f[lang]}</li>)}</ul></>}
            <div className="card-actions">{links(open)}<button type="button" className="button outline small" onClick={() => dialog.current?.close()}>{UI.close[lang]}</button></div>
          </div>
        </dialog>
      )}
    </Section>
  );
}
