"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowDown, ArrowRight, Plus, Minus, Menu, X, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const email = "daudsoffiyah808@gmail.com";
const phone = { label: "+44 7462 264362", href: "tel:+447462264362" };
const linkedin = "https://www.linkedin.com/in/soffiyah-daud-9baaa722b/";
const publications = [
  { title: "Closing the gap: young people’s ideas for HPV vaccination", kind: "Research report", date: "August 2025", href: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change" },
  { title: "A bright future in the fight against HPV-related cancers", kind: "Article", date: "February 2025", href: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers" },
];

function TextLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return <a className="text-link" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span>{children}</span><ArrowUpRight size={19} aria-hidden="true" />{external && <span className="sr-only"> (opens in a new tab)</span>}</a>;
}

function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.div initial={false} whileInView={reduced ? undefined : { y: [18, 0], opacity: [0.75, 1] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="section-heading"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function Education() {
  return <div className="education-block"><h3>Education</h3><dl><div><dt>Keele University</dt><dd>Master’s study · September 2026–present</dd><dd>Currently studying</dd></div><div><dt>University of Greenwich</dt><dd>BSc Public Health · 2025</dd><dd>Upper Second-Class Honours (2:1)</dd></div></dl></div>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className="site-header"><a href="#top" className="wordmark" aria-label="Sofiat Daud, back to top">Sofiat Daud<span className="wordmark-dot" /></a><nav aria-label="Main navigation" className="desktop-nav"><a href="#work">Selected work</a><a href="#about">About</a><a href="#research">Research</a><a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a></nav><button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav" hidden={!open}>{[["Selected work", "#work"], ["About", "#about"], ["Research", "#research"], ["Let’s talk", "#contact"]].map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}<ArrowUpRight size={20} aria-hidden="true" /></a>)}</nav></header>;
}

const projects = [
  { title: "Understanding barriers to HPV vaccination.", organization: "Healthwatch Greenwich", topic: "Qualitative research · Thematic analysis", period: "Peer Researcher · From February 2025", image: "/healthwatch_team_sofiat.jpg", alt: "Sofiat with the Healthwatch Greenwich team", description: "Community research into HPV vaccination barriers, bringing young people’s experiences into recommendations for health services.", role: "Peer Researcher — Healthwatch Greenwich & Southeast Cancer Alliance", detail: "My research work included 12 focus groups and more than 30 individual interviews with diverse community members. I used thematic analysis to interpret the data and inform public health strategy, alongside culturally tailored education materials across three campaigns.", href: publications[0].href, link: "Read the research" },
  { title: "Safeguarding and wellbeing for young women.", organization: "WAND UK", topic: "Youth engagement · Safeguarding", period: "Youth Worker · From May 2025", image: "/sofiat_group_work.jpg", alt: "Sofiat taking part in a community health workshop", description: "Weekly workshops and case management support, connecting young women with wellbeing, mental health and social care information.", role: "Youth Worker — WAND UK", detail: "I design and deliver weekly safeguarding and wellbeing workshops for groups of more than 25 young women. My work also includes case management support for vulnerable young people and youth engagement strategies aligned with safeguarding protocols.", href: null, link: null },
  { title: "Maternal health education and support.", organization: "Young Mums Support Network", topic: "Health literacy · Maternal health", period: "Health Promotion Volunteer · October 2024–April 2025", image: "/sofiat_group_work_two.jpg", alt: "Sofiat working with a community discussion group", description: "Practical health education for young mothers, covering pregnancy, postnatal care and early childhood development.", role: "Health Promotion Volunteer — Young Mums Support Network", detail: "I created and distributed evidence-based maternal and child health education materials and facilitated bi-weekly support workshops for more than 40 young mothers. I worked with a multidisciplinary team to identify service gaps and improve programme accessibility.", href: null, link: null },
];

function CaseStudy({ project }: { project: typeof projects[number] }) {
  const [expanded, setExpanded] = useState(false);
  const id = project.organization.toLowerCase().replaceAll(" ", "-");
  return <article className="case-study"><div className="case-image"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 56vw" className="documentary-image" /><span className="image-label">{project.organization === "Young Mums Support Network" ? "Community work" : project.organization}</span></div><div className="case-copy"><h3>{project.title}</h3><p>{project.description}</p><p className="case-period">{project.period}</p><span className="case-topic">{project.topic}</span><div className="case-actions"><button className="detail-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>My contribution {expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}</button>{project.href && <TextLink href={project.href} external>{project.link}</TextLink>}</div><div id={id} className="case-detail" hidden={!expanded}><h4>{project.role}</h4><p>{project.detail}</p></div></div></article>;
}

export default function Portfolio() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.to(".hero-photo", { yPercent: -9, rotation: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 } });
        gsap.to(".hero-title", { y: 65, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 } });
        const field = gsap.timeline({ scrollTrigger: { trigger: ".field-section", start: "top 70%", end: "top 10%", scrub: 0.6 } });
        field.fromTo(".field-photo", { clipPath: "inset(8% 8% 8% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          .fromTo(".field-photo img", { scale: 1.12 }, { scale: 1, ease: "none" }, 0)
          .fromTo(".field-copy", { y: 45 }, { y: 0, ease: "none" }, 0);
      }, root);
      return () => context.revert();
    });
    return () => mm.revert();
  }, [reduced]);

  return <main ref={root} id="top" className="portfolio"><a className="skip-link" href="#work">Skip to selected work</a><Navigation />
    <section className="hero" aria-labelledby="hero-heading"><div className="hero-topline"><span>Public health. Real people.</span><span>London & Nigeria</span></div><div className="hero-layout"><div className="hero-copy"><h1 id="hero-heading" className="hero-title">Research<br />starts with<br /><span>listening.</span></h1><div className="hero-intro"><p>I’m Sofiat, a public health researcher and community engagement practitioner. I use qualitative research, health education and youth work to bring community experiences into public health decisions.</p><a href="#work" className="hero-action">Explore my work <ArrowDown size={19} aria-hidden="true" /></a></div></div><figure className="hero-photo"><div className="hero-photo-frame"><Image src="/sofiat_speaking.jpg" alt="Sofiat speaking at a community event with Healthwatch Greenwich" fill priority sizes="(max-width: 760px) 90vw, 40vw" className="documentary-image" /></div><figcaption><span>In the community, not just on paper.</span><ArrowUpRight size={18} aria-hidden="true" /></figcaption></figure></div><div className="hero-bottom"><span>Research / Education / Advocacy</span><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">View my CV <Download size={15} aria-hidden="true" /><span className="sr-only"> (PDF, opens in a new tab)</span></a></div></section>
    <section className="intro-section page-width" aria-label="Approach"><Reveal><p className="manifesto">Good public health work starts<br className="desktop-break" /> with the people it’s meant to serve.</p></Reveal><div className="intro-note"><span className="small-mark" aria-hidden="true" /><p>From conversations in London to community health work in Nigeria, my practice brings research and lived experience into the same room.</p></div></section>
    <section id="work" className="work-section page-width"><SectionHeading title="Work, in practice.">A selection of community research, education and support programmes.</SectionHeading><div className="case-list">{projects.map(project => <Reveal key={project.organization}><CaseStudy project={project} /></Reveal>)}</div></section>
    <section className="field-section" aria-labelledby="field-heading"><div className="field-photo"><Image src="/sofiat_speaking.jpg" alt="A community event where Sofiat shares public health research" fill sizes="(max-width: 760px) 100vw, 50vw" className="documentary-image" /></div><div className="field-copy"><h2 id="field-heading">The work happens<br />in the room.</h2><p>A question asked. An experience shared. A conversation that helps someone feel heard. These moments shape how I approach public health.</p><div className="field-rule" /><p className="field-caption">Community engagement is part of the research, from the first conversation onward.</p><a href="#in-conversation" className="field-link">Hear from me <ArrowDown size={18} aria-hidden="true" /></a></div></section>
    <section id="research" className="research-section page-width"><SectionHeading title="Research, shared.">Ideas and findings made accessible beyond the research process.</SectionHeading><div className="publication-list">{publications.map(publication => <a className="publication-row" key={publication.href} href={publication.href} target="_blank" rel="noopener noreferrer"><span className="publication-kind">{publication.kind}<small>Healthwatch Greenwich</small></span><h3>{publication.title}</h3><span className="publication-date">{publication.date}</span><ArrowUpRight size={25} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>)}</div><div className="dissertation"><span className="dissertation-label">BSc dissertation · Greenwich, 2025</span><h3>The role of education in shaping attitudes towards HPV vaccination among Nigerian youths.</h3><p>Exploring the relationship between education and young people’s attitudes towards vaccination.</p></div></section>
    <section id="about" className="about-section page-width"><div className="about-heading"><h2>A researcher.<br />An advocate.<br /><span>A person first.</span></h2><TextLink href="/resume.pdf" external>View my CV</TextLink></div><div className="about-copy"><p className="about-lead">I believe people should have a voice in the decisions that shape their health.</p><p>My public health journey spans Nigeria and the UK. Working with young people, women and community organisations has taught me to listen carefully, ask better questions and make research useful outside the page.</p><p>In Nigeria, my primary health care work included vaccination campaigns and health data collection. In London, my focus has included youth engagement, women’s health education and community research.</p><p>My practice combines qualitative research, focus group facilitation and thematic analysis with health education and community engagement. I’m particularly interested in youth health, maternal health and the barriers people face when accessing information and care.</p><Education /><div className="practice-list"><span>Qualitative research</span><span>Community engagement</span><span>Health education</span><span>Youth & women’s health</span></div></div></section>
    <section id="in-conversation" className="conversation-section page-width"><div className="conversation-copy"><h2>In my own words.</h2><p>A reflection on community health work, research and the experiences behind it.</p><span className="video-note">Video · Sofiat Daud</span><TextLink href="https://www.youtube.com/watch?v=jZTaOhQQ_fk" external>Young Londoners’ health experiences</TextLink></div><video controls playsInline preload="none" poster="/sofiat_speaking.jpg" aria-label="Sofiat Daud reflecting on public health work"><source src="/sofiat_feeback.mp4" type="video/mp4" />Your browser does not support this video. <a href="/sofiat_feeback.mp4">Download the video</a>.</video><p className="video-access-note">Prefer to read? The project summaries and published research above cover my work in text.</p></section>
    <section id="contact" className="contact-section"><div className="page-width"><div className="contact-top"><p>Have a research project, community initiative<br />or opportunity in mind?</p><span className="contact-symbol" aria-hidden="true"><ArrowUpRight /></span></div><h2>Let’s start a<br /><a href={`mailto:${email}`}>conversation.<ArrowUpRight aria-hidden="true" /></a></h2><div className="contact-bottom"><div className="contact-direct"><a className="email-link" href={`mailto:${email}`}>{email}</a><a className="phone-link" href={phone.href}>{phone.label}</a></div><div className="contact-links"><TextLink href={linkedin} external>LinkedIn</TextLink><TextLink href="/resume.pdf" external>CV / Résumé</TextLink></div></div></div></section>
    <footer className="portfolio-footer page-width"><span>© {new Date().getFullYear()} Sofiat Daud</span><span>Made with care. Grounded in people.</span><a href="#top">Back to top <ArrowRight size={15} aria-hidden="true" /></a></footer>
  </main>;
}
