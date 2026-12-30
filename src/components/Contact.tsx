import { useState, type FormEvent } from "react";
import { PROFILE, QUOTE_SERVICES, SERVICES, TIME_SLOTS, UI, type Lang } from "../content";
import { Card, Section, Socials } from "./ui";
import { openWhatsApp } from "../lib";

const localDate = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const TOPICS = [...SERVICES, ...QUOTE_SERVICES];

export default function Contact({ lang, index, topic, setTopic }: { lang: Lang; index: number; topic: string; setTopic: (t: string) => void }) {
  const [fields, setForm] = useState({ name: "", date: "", time: TIME_SLOTS[0], message: "" });
  const form = { ...fields, topic };
  const [tried, setTried] = useState(false);
  const isCall = form.topic === "call";
  const errors = {
    name: !form.name.trim(),
    date: isCall && (!form.date || form.date < localDate(1)),
    message: !isCall && !form.message.trim(),
  };
  const set = (key: keyof typeof fields) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const invalid = Object.entries(errors).find(([, bad]) => bad);
    if (invalid) { document.getElementById(`f-${invalid[0]}`)?.focus(); return; }
    const topic = isCall ? "A call to discuss" : TOPICS.find((s) => s.id === form.topic)?.name.en ?? "Something else";
    openWhatsApp([
      `Hello Tachin, my name is ${form.name.trim()}.`,
      `I need: ${topic}`,
      isCall ? `Preferred time: ${form.date}, ${form.time} (Bangladesh time)` : "",
      form.message.trim(),
    ].filter(Boolean).join("\n"));
  };

  const error = (key: keyof typeof errors, text: string) =>
    tried && errors[key] ? <span className="error" id={`e-${key}`} role="alert">{text}</span> : null;
  const aria = (key: keyof typeof errors) => ({
    id: `f-${key}`, "aria-invalid": tried && errors[key], "aria-describedby": tried && errors[key] ? `e-${key}` : undefined,
  });

  return (
    <Section id="contact" index={index} label={UI.contact[lang]} title={lang === "bn" ? "চলুন কথা" : "Let\u2019s work"} accent={lang === "bn" ? "বলি" : "together"}>
      <div className="split">
        <div>
          <h3>{UI.contactTitle[lang]}</h3>
          <p><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
          <p><a href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer">{PROFILE.whatsappLabel}</a></p>
          <p className="muted">{PROFILE.location[lang]}</p>
          <Socials />
        </div>
        <Card>
        <form className="form" onSubmit={submit} noValidate>
          <label>{UI.yourName[lang]}
            <input {...aria("name")} value={form.name} onChange={set("name")} autoComplete="name" />
            {error("name", UI.nameError[lang])}
          </label>
          <label>{UI.topic[lang]}
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              {TOPICS.map((s) => <option key={s.id} value={s.id}>{s.name[lang]}</option>)}
              <option value="call">{UI.call[lang]}</option>
              <option value="other">{UI.other[lang]}</option>
            </select>
          </label>
          {isCall && (
            <div className="form-pair">
              <label>{UI.date[lang]}
                <input {...aria("date")} type="date" min={localDate(1)} value={form.date} onChange={set("date")} />
                {error("date", UI.dateError[lang])}
              </label>
              <label>{UI.time[lang]}
                <select value={form.time} onChange={set("time")}>{TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
            </div>
          )}
          <label>{UI.message[lang]}
            <textarea {...aria("message")} rows={4} value={form.message} onChange={set("message")} />
            {error("message", UI.messageError[lang])}
          </label>
          <button type="submit" className="button primary">{UI.send[lang]}</button>
          <p className="note">{UI.contactNote[lang]}</p>
        </form>
        </Card>
      </div>
    </Section>
  );
}
