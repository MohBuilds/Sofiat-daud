import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Navigation } from "./portfolio/navigation";
import { RevealObserver } from "./portfolio/reveal";
import { Clip } from "./portfolio/clip";
import { ActionLink, Adire, Coded } from "./portfolio/primitives";
import { chapters, contact, credentials, cvs, dissertation, education, glance, writing, type Chapter } from "./portfolio/content";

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
    </div>
  </section>;
}

function Opener() {
  return <div className="split opener">
    <figure className="col-main" data-reveal>
      <div className="opener-frame"><Image src="/photos/speaking.jpg" alt="Sofiat, centre, speaking into a microphone beside two colleagues at an outdoor community event" fill sizes="(max-width: 860px) 100vw, 856px" /></div>
      <figcaption>Speaking at a Healthwatch Greenwich community event in London (centre).</figcaption>
    </figure>
  </div>;
}

function ChapterMedia({ chapter }: { chapter: Chapter }) {
  if (!chapter.photo) return null;
  const { src, alt, caption, width, height, position } = chapter.photo;
  return <figure className="chapter-photo" data-reveal>
    <div className="chapter-photo-frame" style={{ aspectRatio: `${width} / ${height}` }}><Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 856px" style={{ objectPosition: position }} /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function ChapterPoints({ chapter }: { chapter: Chapter }) {
  return <ul className="chapter-points">{chapter.points.map(point => <li key={point}><Coded text={point} /></li>)}</ul>;
}

function ChapterClip() {
  return <figure className="clip">
    <Clip src="/photos/hpv-outreach.mp4" poster="/photos/hpv-outreach-poster.jpg" label="HPV street-outreach clip" describedBy="clip-note" />
    <figcaption id="clip-note">Street outreach clip from Healthwatch Greenwich’s Instagram. The spoken audio isn’t captioned.</figcaption>
  </figure>;
}

function Chapter({ chapter }: { chapter: Chapter }) {
  return <article className={`split chapter chapter-${chapter.id}`} aria-labelledby={`${chapter.id}-line`}>
    <div className="chapter-meta"><p className="chapter-role">{chapter.role}</p><p>{chapter.organisation}</p><p className="chapter-when">{chapter.period} · {chapter.place}</p></div>
    <div className="col-main">
      <h3 id={`${chapter.id}-line`}>{chapter.line}</h3>
      {chapter.id === "healthwatch"
        ? <div className="chapter-with-clip"><ChapterPoints chapter={chapter} /><ChapterClip /></div>
        : <ChapterPoints chapter={chapter} />}
      <ChapterMedia chapter={chapter} />
    </div>
  </article>;
}

function Fieldwork() {
  return <section id="fieldwork" className="fieldwork" aria-labelledby="fieldwork-heading">
    <div className="split fieldwork-head">
      <h2 id="fieldwork-heading" className="section-title col-rail">Fieldwork</h2>
      <p className="section-lede col-main">Community research, health education and support across London and Nigeria.</p>
    </div>
    <Opener />
    {chapters.map(c => <Chapter key={c.id} chapter={c} />)}
  </section>;
}

function Writing() {
  const meta = (w: (typeof writing)[number]) => [w.kind, w.date, w.source].filter(Boolean).join(" · ");
  return <section id="writing" className="writing" data-field="indigo" aria-labelledby="writing-heading">
    <Adire cols={14} rows={1} seed={4} className="writing-band" />
    <div className="split writing-inner">
      <h2 id="writing-heading" className="section-title col-rail">Writing &amp; research</h2>
      <ul className="writing-list col-main">
        {writing.map(w => <li key={w.href}><a href={w.href} target="_blank" rel="noopener noreferrer">
          <span className="writing-title">{w.title}</span>
          <span className="writing-meta">{meta(w)}</span>
          <ArrowUpRight className="writing-icon" size={20} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a></li>)}
        <li><details className="dissertation">
          <summary>
            <span className="writing-title">{dissertation.title}</span>
            <span className="writing-meta">Dissertation · BSc, University of Greenwich · 2025</span>
            <ChevronDown className="writing-icon" size={20} aria-hidden="true" />
          </summary>
          <div className="dissertation-inner">
            <p className="dissertation-context">{dissertation.context}</p>
            <dl className="dissertation-facts">
              <div><dt>Question</dt><dd>{dissertation.question}</dd></div>
              <div><dt>Method</dt><dd>{dissertation.method}</dd></div>
              <div><dt>What the literature showed</dt><dd><ul>{dissertation.findings.map(f => <li key={f}>{f}</li>)}</ul></dd></div>
              <div><dt>Recommended</dt><dd>{dissertation.recommendation}</dd></div>
              <div><dt>Limits I noted</dt><dd>{dissertation.limits}</dd></div>
            </dl>
            <ActionLink href={`mailto:${contact.email}?subject=Dissertation%20request`} kind="mail" variant="text">Request the full text</ActionLink>
          </div>
        </details></li>
      </ul>
    </div>
  </section>;
}

function Skills() {
  return <section id="skills" className="skills" aria-labelledby="skills-heading">
    <div className="split">
      <h2 id="skills-heading" className="section-title col-rail">Skills</h2>
      <dl className="ledger col-main">
        {glance.map(row => <div key={row.term} className="ledger-row"><dt>{row.term}</dt><dd>{row.detail.map(d => <span key={d}>{d}</span>)}</dd></div>)}
      </dl>
    </div>
  </section>;
}

function Education() {
  return <section id="education" className="education" aria-labelledby="education-heading">
    <div className="split">
      <h2 id="education-heading" className="section-title col-rail">Education</h2>
      <div className="col-main">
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
      </div>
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
      <Fieldwork />
      <Writing />
      <Skills />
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
