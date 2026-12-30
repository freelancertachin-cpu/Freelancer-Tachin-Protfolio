import { useRef, useState, type PointerEvent } from "react";
import { PROFILE, type Lang } from "../content";
import Brand from "./Brand";
import Icon from "./Icon";
import { Socials } from "./ui";

const KNOB = 44, PAD = 4;

/** Drag the knob to the end to open the mail app. Tap or Enter works too: it is a real mailto link. */
function SlideToEmail({ lang }: { lang: Lang }) {
  const [x, setX] = useState(0);
  const drag = useRef<{ start: number; max: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const href = `mailto:${PROFILE.email}`;

  const down = (e: PointerEvent<HTMLAnchorElement>) => {
    dragged.current = false;
    if (!(e.target as Element).closest(".knob")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { start: e.clientX, max: e.currentTarget.clientWidth - KNOB - PAD * 2, moved: false };
  };
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    const d = drag.current;
    if (!d) return;
    const next = Math.min(d.max, Math.max(0, e.clientX - d.start));
    if (next > 6) d.moved = true;
    setX(next);
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    dragged.current = d.moved;
    if (d.moved && x >= d.max * 0.85) window.location.href = href;
    setX(0);
  };

  return (
    <a className="slide" href={href} draggable={false} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null; setX(0); }}
      onClick={(e) => { if (dragged.current) { e.preventDefault(); dragged.current = false; } }}
      aria-label={lang === "bn" ? "ইমেইল করতে স্লাইড করুন" : "Slide to email me"}>
      <span className="slide-fill" style={{ width: x ? x + KNOB : 0 }} />
      <span className="slide-label">{lang === "bn" ? "ইমেইল করতে স্লাইড করুন" : "Slide to email me"}<Icon name="arrow" /></span>
      <span className="knob" style={{ transform: `translateX(${x}px)` }}><Icon name="mail" /></span>
    </a>
  );
}

const SCENES = [
  { id: "avatar", image: PROFILE.avatar, caption: { en: "Hi, I'm Tachin. Let's build something.", bn: "আমি তাছিন। চলুন কিছু তৈরি করি।" } },
  { id: "poster", image: PROFILE.poster, caption: { en: "Making media matter.", bn: "মিডিয়াকে অর্থবহ করা।" } },
  { id: "grey", image: PROFILE.greyPhoto, caption: { en: "Founder of VintoxBd IT Institute.", bn: "VintoxBd IT Institute-এর প্রতিষ্ঠাতা।" } },
  { id: "cover", image: PROFILE.cover, caption: { en: "Imagination: being creative.", bn: "কল্পনা: সৃজনশীল থাকা।" } },
  { id: "portrait", image: PROFILE.monoPhoto, caption: { en: "Founder, developer and digital creative.", bn: "প্রতিষ্ঠাতা, ডেভেলপার ও ডিজিটাল ক্রিয়েটিভ।" } },
];

export default function Footer({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [copied, setCopied] = useState(false);
  const swipe = useRef(0);
  const bn = lang === "bn";
  const step = (by: number) => setAt((i) => (i + by + SCENES.length) % SCENES.length);
  const copy = () => navigator.clipboard?.writeText(PROFILE.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }, () => {});

  return (
    <footer className="footer">
      <div className="stage" role="group" aria-roledescription="carousel" aria-label={bn ? "ছবির গ্যালারি" : "Picture scenes"}
        onPointerDown={(e) => { swipe.current = e.clientX; }}
        onPointerUp={(e) => { const dx = e.clientX - swipe.current; if (e.pointerType === "touch" && Math.abs(dx) > 48) step(dx < 0 ? 1 : -1); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}>
        {SCENES.map((s, i) => (
          <figure key={s.id} className={`scene scene-${s.id} ${i === at ? "on" : ""}`} aria-hidden={i !== at}>
            <img {...s.image} sizes="(max-width: 700px) 100vw, 700px" alt={i === at ? s.caption[lang] : ""} loading="lazy" decoding="async" draggable={false} />
            <figcaption>{s.caption[lang]}</figcaption>
          </figure>
        ))}
      </div>

      <div className="stage-bar">
        <button type="button" className="tool" onClick={() => step(-1)} aria-label={bn ? "আগের ছবি" : "Previous scene"}><Icon name="left" /></button>
        <div className="pager">
          {SCENES.map((s, i) => <button type="button" key={s.id} aria-label={`${bn ? "ছবি" : "Scene"} ${i + 1}`} aria-current={i === at} onClick={() => setAt(i)} />)}
        </div>
        <button type="button" className="tool" onClick={() => step(1)} aria-label={bn ? "পরের ছবি" : "Next scene"}><Icon name="right" /></button>
      </div>

      <div className="wrap footer-body">
        <p className="end-line">{bn ? "আপনার পরের আইডিয়াটা " : "Let's build your next "}<em>{bn ? "বাস্তব করি" : "idea"}</em></p>
        <SlideToEmail lang={lang} />
        <button type="button" className="copy-mail" onClick={copy}><Icon name="copy" /><span aria-live="polite">{copied ? (bn ? "কপি হয়েছে" : "Copied") : PROFILE.email}</span></button>
        <Socials />
        <Brand />
        <span className="signature-mark" aria-hidden="true" />
        <p>© {new Date().getFullYear()} {PROFILE.fullName[lang]} · {PROFILE.location[lang]}</p>
        <details className="privacy">
          <summary>{bn ? "গোপনীয়তা" : "Privacy"}</summary>
          <p>{bn
            ? "এই সাইটের কোডে কোনো অ্যানালিটিক্স বা ট্র্যাকিং নেই। ভাষা ও থিমের পছন্দ আপনার ব্রাউজারেই থাকে। ফন্ট আসে Google Fonts থেকে। ফর্মের তথ্য আপনি WhatsApp-এ পাঠালে তবেই পৌঁছায়।"
            : "This site's code has no analytics or tracking. Your theme choice stays in your browser. Fonts load from Google Fonts. Form details reach me only when you send them in WhatsApp."}</p>
        </details>
      </div>
    </footer>
  );
}
