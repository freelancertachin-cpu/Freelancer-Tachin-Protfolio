import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { UI, type Lang } from "../content";
import Brand from "./Brand";
import Icon from "./Icon";

interface Props { lang: Lang; dark: boolean; toggleTheme: () => void; onNavigate: () => void }

const PRIMARY = [["about", UI.about], ["skills", UI.skillsNav], ["services", UI.services], ["projects", UI.projects]] as const;
const MORE = [["case-studies", UI.cases], ["experience", UI.experience], ["timeline", UI.timeline], ["education", UI.education], ["certificates", UI.certificates], ["testimonials", UI.clients]] as const;
const ALL = [...PRIMARY, ...MORE, ["contact", UI.contact] as const];

export default function Header({ lang, dark, toggleTheme, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const nav = useRef<HTMLElement>(null);
  const themeLabel = (dark ? UI.themeLight : UI.themeDark)[lang];

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const [id] of ALL) if ((document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4) current = id;
      setActive(current);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // The highlight pill slides to the link for the section in view.
  useLayoutEffect(() => {
    const key = MORE.some(([id]) => id === active) ? "more" : active;
    const el = nav.current?.querySelector<HTMLElement>(`[data-nav="${key}"]`);
    setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : { left: 0, width: 0 });
  }, [active, lang]);

  useEffect(() => {
    if (!open && !more) return;
    const close = () => { setOpen(false); setMore(false); };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: Event) => { if (!(e.target as Element).closest(".header")) close(); };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => { removeEventListener("keydown", onKey); removeEventListener("pointerdown", onDown); };
  }, [open, more]);

  const go = () => { setOpen(false); setMore(false); onNavigate(); };
  const link = ([id, label]: (typeof ALL)[number]) => (
    <a key={id} data-nav={id} href={`#${id}`} onClick={go} aria-current={active === id ? "location" : undefined}>{label[lang]}</a>
  );

  return (
    <header className="header">
      <div className="header-row">
        <a className="brand" href="#top" onClick={go} ><Brand /></a>

        <nav className="desktop-nav" aria-label="Primary" ref={nav}>
          <span className="pill" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} aria-hidden="true" />
          {PRIMARY.map(link)}
          <button type="button" data-nav="more" aria-expanded={more} aria-controls="more-menu" onClick={() => setMore(!more)}>{UI.more[lang]} ▾</button>
          {more && <div className="more-menu" id="more-menu">{MORE.map(link)}</div>}
        </nav>

        <div className="header-tools">
          <button type="button" className="tool" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}><Icon name={dark ? "sun" : "moon"} /></button>
          <a className="button primary small contact-cta" href="#contact" onClick={go}>{UI.contact[lang]}</a>
          <button type="button" className="tool menu-button" aria-expanded={open} aria-controls="mobile-nav" aria-label={(open ? UI.close : UI.menu)[lang]} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
          {ALL.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={go} aria-current={active === id ? "location" : undefined} style={{ animationDelay: `${i * 30}ms` }}>
              <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>{label[lang]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
