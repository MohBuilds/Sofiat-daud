import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "./portfolio/navigation";
import { RevealObserver } from "./portfolio/reveal";
import { Clip } from "./portfolio/clip";
import { ActionLink, Adire, Coded } from "./portfolio/primitives";
import { chapters, contact, credentials, cvs, dissertation, education, glance, summary, writing, type Chapter } from "./portfolio/content";

function Hero() {
  return <section id="top" className="hero" data-field="indigo" aria-labelledby="hero-name">
    <Adire cols={9} rows={10} className="hero-adire" />
    <div className="hero-copy">
      <div className="hero-portrait"><Image src="/photos/portrait.jpg" alt="Portrait of Sofiat Daud" width={400} height={400} priority sizes="132px" /></div>
      <h1 id="hero-name" className="hero-name"><span className="line"><span>Sofiat</span></span><span className="line"><span>Daud</span></span></h1>
      <p className="hero-role">Public health researcher · Qualitative research · Health inequalities</p>
      <p className="hero-line">I listen to communities in London and Nigeria, and turn what they tell me into research and culturally tailored health education.</p>
      <div className="actions">
        <ActionLink href="#fieldwork" variant="solid">See the fieldwork</ActionLink>
        <ActionLink href={cvs[0].href} kind="download">Download CV</ActionLink>
      </div>
      <p className="hero-now">Now studying for a Master of Public Health at Keele University.</p>
    </div>
    <figure className="hero-photo">
      <div className="hero-photo-frame"><Image src="/photos/speaking.jpg" alt="Sofiat, centre, speaking into a microphone at an outdoor community event with Healthwatch Greenwich" fill priority sizes="(max-width: 860px) 100vw, 44vw" /></div>
      <figcaption>Speaking for Healthwatch Greenwich at a community event in London.</figcaption>
    </figure>
  </section>;
}

function Voice() {
  return <section className="voice" aria-labelledby="voice-quote">
    <h2 id="voice-quote" className="voice-quote">Reducing health inequalities by putting <mark className="code" data-reveal>community voice</mark> at the centre of services.</h2>
    <p className="voice-summary"><Coded text={summary} /></p>
  </section>;
}

function Glance() {
  return <section id="glance" className="glance" aria-labelledby="glance-heading">
    <h2 id="glance-heading" className="section-title">At a glance</h2>
    <dl className="ledger">
      {glance.map(row => <div key={row.term} className="ledger-row"><dt>{row.term}</dt><dd>{row.detail.map(d => <span key={d}>{d}</span>)}</dd></div>)}
    </dl>
  </section>;
}

function ChapterMedia({ chapter }: { chapter: Chapter }) {
  if (!chapter.photo) return <div className="chapter-cloth" data-field="indigo"><Adire cols={12} rows={4} seed={2} /><p>{chapter.place}, {chapter.period.slice(-4)}</p></div>;
  const { src, alt, caption, width, height, position } = chapter.photo;
  return <figure className="chapter-photo" data-reveal>
    <div className="chapter-photo-frame" style={{ aspectRatio: `${width} / ${height}` }}><Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 90vw" style={{ objectPosition: position }} /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Chapter({ chapter }: { chapter: Chapter }) {
  return <article className={`chapter chapter-${chapter.id}`} aria-labelledby={`${chapter.id}-line`}>
    <ChapterMedia chapter={chapter} />
    <div className="chapter-body">
      <div className="chapter-meta">
        <p className="chapter-role">{chapter.role}</p>
        <p>{chapter.organisation}</p>
        <p className="chapter-when">{chapter.period} · {chapter.place}</p>
      </div>
      <div className="chapter-text">
        <h3 id={`${chapter.id}-line`}>{chapter.line}</h3>
        <ul>{chapter.points.map(p => <li key={p}><Coded text={p} /></li>)}</ul>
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
      <p>Four roles across London and Nigeria, research roles first. Highlighted phrases are the figures reported in my CV.</p>
    </div>
    {chapters.map(c => <Chapter key={c.id} chapter={c} />)}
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
      <Voice />
      <Glance />
      <Fieldwork />
      <Writing />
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
