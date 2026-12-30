import { MISSION, PROFILE, UI, type Lang } from "../content";
import { Socials } from "./ui";

export default function Hero({ lang }: { lang: Lang }) {
  const first = PROFILE.name[lang].split(" ")[0];
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <img className="avatar" {...PROFILE.portrait} sizes="128px" alt={UI.portraitAlt[lang]} />
        <p className="hero-role">{PROFILE.role[lang]}</p>
        <h1 id="hero-title">
          <span className="line"><span>{UI.hi[lang]} <span className="signature">{first}</span>.</span></span>
          <span className="line dim"><span>{UI.headline[lang]}</span></span>
        </h1>
        <p className="lede">{MISSION[lang]}</p>
        <div className="actions">
          <a className="button primary" href="#projects">{UI.viewProjects[lang]} ↘</a>
          <a className="button outline" href="#contact">{UI.contactMe[lang]}</a>
          <a className="button ghost" href={PROFILE.resume} download>↓ {UI.resume[lang]}</a>
        </div>
        <Socials />
      </div>
    </section>
  );
}
