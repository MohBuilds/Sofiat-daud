import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "./portfolio/navigation";
import { RevealObserver } from "./portfolio/reveal";
import { Clip } from "./portfolio/clip";
import { ActionLink, Adire, Coded } from "./portfolio/primitives";
import { chapters, contact, credentials, cvs, dissertation, education, glance, summary, writing, type Chapter } from "./portfolio/content";

function Hero() {
  return <section id="top" className="hero" data-field="indigo" aria-labelledby="hero-name">
    <Adire cols={16} rows={9} className="hero-adire" />
    <div className="hero-inner">
      <div className="hero-copy">
        <h1 id="hero-name" className="hero-name"><span className="line"><span>Sofiat</span></span><span className="line"><span>Daud</span></span></h1>
        <p className="hero-role">Public health researcher <span aria-hidden="true">·</span> MPH student at Keele University</p>
        <p className="hero-line">I listen to communities in London and Nigeria, and turn what they tell me into research and culturally tailored health education.</p>
        <div className="actions">
          <ActionLink href="#fieldwork" variant="solid">See the fieldwork</ActionLink>
          <ActionLink href={cvs[0].href} kind="download">Download CV</ActionLink>
        </div>
      </div>
      <div className="hero-portrait"><Image src="/photos/portrait.jpg" alt="Portrait of Sofiat Daud" width={400} height={400} priority sizes="(max-width: 860px) 96px, 260px" /></div>
    </div>
  </section>;
}

function Opener() {
  return <section className="opener" aria-label="Sofiat at work">
    <figure className="opener-figure" data-reveal>
      <div className="opener-frame"><Image src="/photos/speaking.jpg" alt="Sofiat, centre, speaking into a microphone beside two colleagues at an outdoor community event" fill sizes="(max-width: 860px) 100vw, 910px" /></div>
      <figcaption>Speaking for Healthwatch Greenwich at a community event in London. Sofiat is in the centre.</figcaption>
    </figure>
  </section>;
}

function Glance() {
  return <section id="glance" className="glance" aria-labelledby="glance-heading">
    <h2 id="glance-heading" className="section-title">Research practice</h2>
    <p className="glance-summary"><Coded text={summary} /></p>
    <dl className="ledger">
      {glance.filter(row => row.term !== "Studying" && row.term !== "Degree").map(row => <div key={row.term} className="ledger-row"><dt>{row.term}</dt><dd>{row.detail.map(d => <span key={d}>{d}</span>)}</dd></div>)}
    </dl>
  </section>;
}

function ChapterMedia({ chapter }: { chapter: Chapter }) {
  if (!chapter.photo) return null;
  const { src, alt, caption, width, height, position } = chapter.photo;
  return <figure className="chapter-photo" data-reveal>
    <div className="chapter-photo-frame" style={{ aspectRatio: `${width} / ${height}` }}><Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 90vw" style={{ objectPosition: position }} /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function ChapterIdentity({ chapter }: { chapter: Chapter }) {
  return <div className="chapter-meta"><p className="chapter-role">{chapter.role}</p><p>{chapter.organisation}</p><p className="chapter-when">{chapter.period} · {chapter.place}</p></div>;
}

function ChapterPoints({ chapter }: { chapter: Chapter }) {
  return <ul className="chapter-points">{chapter.points.map(point => <li key={point}><Coded text={point} /></li>)}</ul>;
}

function Chapter({ chapter }: { chapter: Chapter }) {
  if (chapter.id !== "healthwatch") return <article className={`chapter chapter-supporting chapter-${chapter.id}`} aria-labelledby={`${chapter.id}-line`}>
    <div className="chapter-supporting-content"><ChapterIdentity chapter={chapter} /><h3 id={`${chapter.id}-line`}>{chapter.line}</h3><ChapterPoints chapter={chapter} /></div>
    <ChapterMedia chapter={chapter} />
  </article>;

  return <article className={`chapter chapter-${chapter.id}`} aria-labelledby={`${chapter.id}-line`}>
    <div className="chapter-body chapter-introduction">
      <ChapterIdentity chapter={chapter} />
      <div className="chapter-text"><h3 id={`${chapter.id}-line`}>{chapter.line}</h3><ActionLink href={writing[0].href} kind="external" variant="text">Read the research report</ActionLink></div>
    </div>
    <ChapterMedia chapter={chapter} />
    <div className="chapter-body">
      <div className="chapter-text">
        <h4>My contribution</h4>
        <ChapterPoints chapter={chapter} />
        <p className="chapter-methods">{chapter.methods.join(" · ")}</p>
        {chapter.id === "healthwatch" && <div className="chapter-extra">
          <figure className="clip">
            <Clip src="/photos/hpv-outreach.mp4" poster="/photos/hpv-outreach-poster.jpg" label="HPV street-outreach clip" describedBy="clip-note" />
            <figcaption id="clip-note">“Who can get HPV?” A six-second street-outreach clip shared on Healthwatch Greenwich’s Instagram. The on-screen text carries the message; the spoken audio is not captioned.</figcaption>
          </figure>
          <div className="clip-report">
            <p className="clip-report-kind">{writing[0].kind} · {writing[0].source} · {writing[0].date}</p>
            <p className="clip-report-title">{writing[0].title}</p>
            <p>The published findings from this study, with young people’s own ideas for closing the gap in HPV vaccination.</p>
            <ActionLink href={writing[0].href} kind="external" variant="text">Read the report</ActionLink>
          </div>
        </div>}
      </div>
    </div>
  </article>;
}

function Fieldwork() {
  return <section id="fieldwork" className="fieldwork" aria-labelledby="fieldwork-heading">
    <div className="fieldwork-head">
      <h2 id="fieldwork-heading" className="section-title">Fieldwork</h2>
      <p>Community research, health education and support across London and Nigeria.</p>
    </div>
    {chapters.map(c => <Chapter key={c.id} chapter={c} />)}
    <p className="fieldwork-source">Project figures are reported in my CV.</p>
  </section>;
}

function Writing() {
  return <section id="writing" className="writing" data-field="indigo" aria-labelledby="writing-heading">
    <Adire cols={14} rows={1} seed={4} className="writing-band" />
    <div className="writing-inner">
      <h2 id="writing-heading" className="section-title">Writing &amp; research</h2>
      <ul className="writing-list">
        {writing.map(w => <li key={w.href}><a href={w.href} target="_blank" rel="noopener noreferrer">
          <span className="writing-kind">{w.kind}{w.date && ` · ${w.date}`}</span>
          <span className="writing-title">{w.title}</span>
          <span className="writing-source">{w.source}<ArrowUpRight size={20} aria-hidden="true" /></span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a></li>)}
        <li><div className="writing-row">
          <span className="writing-kind">Dissertation · 2025</span>
          <span className="writing-title">{dissertation.title}</span>
          <span className="writing-source">{dissertation.context}</span>
        </div></li>
      </ul>
    </div>
  </section>;
}

function Education() {
  return <section id="education" className="education" aria-labelledby="education-heading">
    <h2 id="education-heading" className="section-title">Education</h2>
    <ol className="study">
      {education.map(e => <li key={e.award}>
        <p className="study-when">{e.period}</p>
        <div><h3>{e.award}</h3><p className="study-place">{e.place}</p>{e.note && <p className="study-note">{e.note}</p>}</div>
      </li>)}
    </ol>
    <div className="credentials">
      <h3>Certifications &amp; memberships</h3>
      <ul>{credentials.map(c => <li key={c.name}><span>{c.name}</span>{c.detail && <span className="credential-detail">{c.detail}</span>}</li>)}</ul>
    </div>
  </section>;
}

function Contact() {
  return <section id="contact" className="contact" aria-labelledby="contact-heading">
    <div className="contact-head">
      <h2 id="contact-heading" className="contact-title">Write to me.</h2>
      <div className="contact-portrait"><Image src="/photos/portrait.jpg" alt="" width={400} height={400} sizes="(max-width: 860px) 120px, 200px" /></div>
    </div>
    <p className="contact-lede">Have a research project, community initiative or opportunity in mind? I’d love to hear about it.</p>
    <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
    <div className="contact-grid">
      <div><p className="contact-label">Phone</p><a href={contact.phone.href}>{contact.phone.label}</a></div>
      <div><p className="contact-label">Based in</p><p>{contact.location}</p></div>
      <div><p className="contact-label">Online</p><ActionLink href={contact.linkedin} kind="external" variant="text">LinkedIn</ActionLink></div>
      <div><p className="contact-label">CVs</p>{cvs.map(cv => <ActionLink key={cv.href} href={cv.href} kind="download" variant="text">{cv.label}</ActionLink>)}</div>
    </div>
  </section>;
}

export default function Portfolio() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Opener />
      <Fieldwork />
      <Writing />
      <Glance />
      <Education />
      <Contact />
    </main>
    <footer className="footer" data-field="indigo">
      <Adire cols={16} rows={1} seed={1} className="footer-band" />
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Sofiat Daud</span>
        <span>London · Nigeria</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
    <RevealObserver />
  </>;
}
