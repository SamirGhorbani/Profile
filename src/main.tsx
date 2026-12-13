import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/vazirmatn/index.css";
import "./style.css";
import { de } from "./i18n/de";
import { en } from "./i18n/en";
import { fa } from "./i18n/fa";
import type { Locale } from "./i18n/types";
import { profile, projectMeta, assetUrl } from "./data/profile";
import { Icon, type SymbolName } from "./Icons";

const languages = {de, en, fa};
const sections = ["about","experience","skills","projects","education","contact"] as (keyof typeof de.nav)[];
const statIcons: SymbolName[] = ["work","users","trend","globe"];
const labels = {
  de: ["Sept. 2009 – Feb. 2014", "Deutsch", "KI-gestützte Erkennung von Fahrzeugkennzeichen bei Iran Khodro Khorasan.", "Digitalisierung des Beschaffungsprozesses bei Matin Asman Pars."],
  en: ["Sep 2009 – Feb 2014", "German", "AI-based recognition of vehicle licence plates at Iran Khodro Khorasan.", "Digitised the procurement workflow at Matin Asman Pars."],
  fa: ["سپتامبر ۲۰۰۹ تا فوریهٔ ۲۰۱۴", "آلمانی", "تشخیص خودکار پلاک خودروها با هوش مصنوعی در ایران‌خودرو خراسان.", "دیجیتالی‌سازی گردش کار خرید در شرکت متین آسمان پارس."],
};

function Tags({items}: {items: string[]}) {
  return <div className="tags">{items.map(item => <bdi key={item}>{item}</bdi>)}</div>
}

function App() {
  const [locale, change] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved === "fa" || saved === "en") return saved;
    } catch {}
    return "de";
  });
  const [menu, toggle] = useState(false);
  const [active, highlight] = useState("about");
  const [filter, select] = useState("all");
  const {nav, hero, experience, projects, skills, education, about, contact, ui, meta} = languages[locale];
  const [period, pdfLanguage, recognition, purchasing] = labels[locale];
  const name = locale === "fa" ? profile.nameFa : profile.name;
  const mail = "mailto:" + profile.email;
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    try { localStorage.setItem("language", locale) } catch {}
  }, [locale, meta]);

  useEffect(() => {
    function update() {
      const bottom = window.scrollY + innerHeight >= document.body.scrollHeight - 3;
      const current = sections.filter(id => document.getElementById(id)!.getBoundingClientRect().top <= 120);
      highlight(bottom ? "contact" : current.at(-1) === "skills" && innerWidth > 850 ? "experience" : current.at(-1) ?? "about");
    }
    update();
    window.addEventListener("scroll", update, {passive:true});
    return () => window.removeEventListener("scroll", update);
  }, [locale,filter]);

  return <>
    <header onKeyDown={event => event.key === "Escape" && toggle(false)}>
      <div className="wrap bar">
        <a className="brand" href="#about" dir="ltr" onClick={()=>toggle(false)}><span>&lt;</span>SG<span>/&gt;</span></a>
        <nav className={menu ? "open" : ""}>{sections.map(id =>
          <a href={"#"+id} key={id} aria-current={active===id ? "location" : undefined} onClick={()=>toggle(false)}>{nav[id]}</a>
        )}</nav>
        <label dir="ltr"><Icon name="globe"/>{locale.toUpperCase()}<Icon name="down"/>
          <select aria-label={ui.language} value={locale} onChange={event=>{change(event.target.value as Locale); toggle(false)}}>
            <option value="de">Deutsch</option><option value="en">English</option><option value="fa">فارسی</option>
          </select>
        </label>
        <button className="menu" aria-label={menu?ui.close:ui.menu} aria-expanded={menu} onClick={()=>toggle(!menu)}><Icon name="menu"/></button>
      </div>
    </header>
    <main className="wrap" onClick={()=>toggle(false)}>
      <section id="about">
        <div className="hero">
          <div>
            <small className="status">{hero.availability}</small>
            <h1>{name}</h1>
            <strong>{hero.role}</strong>
            <p>{hero.summary}</p>
            <div className="actions">
              <a className="primary" href="#contact"><Icon name="mail"/>{hero.primaryCta}</a>
              <a href={assetUrl(profile.cv)} download><Icon name="download"/>{ui.downloadCv}</a>
              <a className="linkedin" href={profile.linkedin} aria-label={contact.linkedinLabel} target="_blank" rel="noreferrer"><b>in</b></a>
            </div>
          </div>
          <div className="orbit" dir="ltr">
            <img src={assetUrl(profile.avatar)} alt={ui.portraitAlt}/>
            <i>.NET</i><i>C#</i><i><Icon name="db"/></i><i><span>A</span></i>
          </div>
        </div>
        <div className="stats panel">{hero.stats.map((stat,index)=>
          <div key={index}><em><Icon name={statIcons[index]}/></em><div><b dir="ltr">{stat.value}</b><small>{index===3 ? education.languages[0].name : stat.label}</small></div></div>
        )}</div>
      </section>
      <div className="columns">
        <section id="experience">
          <h2><Icon name="work"/>{experience.title}</h2>
          <div className="panel timeline">{experience.items.map((job,index)=>
            <article key={index}>
              <small>{job.period}</small><h3>{job.role}</h3>
              <div>{job.company}{job.company!==job.location && index!==4 && " · "+job.location}</div>
              {index<4 && <ul>{job.bullets.slice(0,[4,3,2,1][index]).map(line=><li key={line}>{line}</li>)}</ul>}
            </article>
          )}</div>
        </section>
        <aside>
          <section id="skills">
            <h2><Icon name="code"/>{skills.title}</h2>
            <div className="panel">{skills.groups.map((group,index)=>
              <article key={group.title}><h3>{group.title}</h3><Tags items={index===2 ? group.items.slice(0,1) : group.items}/></article>
            )}</div>
          </section>
          <h2><Icon name="globe"/>{education.languagesTitle}</h2>
          <div className="panel">{education.languages.map(language=><div className="row" key={language.name}>{language.name}<bdi>{language.level}</bdi></div>)}</div>
          <h2><Icon name="person"/>{skills.strengthsTitle}</h2>
          <div className="panel"><Tags items={skills.strengths.map(item=>item.title)}/></div>
        </aside>
      </div>
      <section id="projects">
        <h2><Icon name="layers"/>{projects.title}</h2>
        <div className="filters">{Object.entries(projects.categories).map(([key,title])=>
          <button key={key} aria-pressed={filter===key} onClick={()=>select(key)}>{title}</button>)}</div>
        <div className="grid">{projectMeta.filter(item=>filter==="all" || item.category===filter).map(item=>{
          const copy = projects.items[item.id];
          const summaries = {ats:copy.summary,bonus:copy.summary,anpr:recognition,procurement:purchasing,dms:copy.summary};
          return <article className="panel" key={item.id}>
            <small>{copy.category} · {item.id==="dms" ? "Windows Forms" : item.id==="procurement" ? "MYCO" : "IKKCO"}</small>
            <h3>{copy.title}</h3><p>{summaries[item.id]}</p>
            {item.github && <a href={item.github}>{ui.repo} ↗</a>} {item.demo && <a href={item.demo}>{ui.demo} ↗</a>}
          </article>
        })}</div>
      </section>
      <div className="columns">
        <section id="education">
          <h2><Icon name="study"/>{nav.education}</h2>
          <div className="panel"><small>{period}</small><h3>{education.degree.title}</h3>
            {education.degree.school}<p>{education.degree.grade}</p><b>{education.degree.projectLabel}</b>
            <p>{education.degree.project}</p>
          </div>
        </section>
        <section><h2><Icon name="pin"/>{education.eligibilityTitle}</h2>
          <div className="panel">{education.eligibility.map(item=><div key={item.label} className="row"><b>{item.label}</b>{item.value}</div>)}</div>
        </section>
      </div>
      <section id="contact">
        <h2><Icon name="mail"/>{contact.title}</h2>
        <div className="panel"><h3>{about.quote}</h3><p>{about.paragraphs[2]}</p>
          <div className="actions">
            <a href={mail} dir="ltr">{profile.email}</a><a href={"tel:"+profile.phoneHref} dir="ltr">{profile.phone}</a>
            <a href={profile.linkedin}>{contact.ctaLinkedin} ↗</a>
          </div>
          <p>{contact.documentsTitle} · {pdfLanguage}</p>
          <div className="actions">
            <a href={assetUrl(profile.cv)} download><Icon name="download"/>{ui.downloadCv}</a>
            <a href={assetUrl(profile.coverLetter)} download><Icon name="download"/>{ui.downloadCover}</a>
          </div>
        </div>
      </section>
      <footer className="row">© {name}<a href="#about">{ui.backToTop} ↑</a></footer>
    </main>
  </>
}

createRoot(document.getElementById("root")!).render(<App/>);
