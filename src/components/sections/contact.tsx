import Image from "next/image";
import { contact, cvs } from "@/content/site";
import { ActionLink } from "@/components/ui/action-link";
import { CopyButton } from "@/components/ui/copy-button";

export function Contact() {
  return <section id="contact" className="contact" data-field="indigo" aria-labelledby="contact-heading">
    <div className="contact-head">
      <h2 id="contact-heading" className="contact-title">Write to me.</h2>
      <div className="contact-portrait"><Image src="/photos/sofiat-portrait.jpg" alt="Portrait of Sofiat Daud" width={800} height={800} sizes="(max-width: 860px) 104px, 200px" /></div>
    </div>
    <p className="contact-lede">Have a research project, community initiative or opportunity in mind? I’d love to hear about it.</p>
    <div className="contact-email-row">
      <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
      <CopyButton value={contact.email} label="email address" />
    </div>
    <div className="contact-grid">
      <div><p className="contact-label">Phone</p><div className="contact-phone"><a href={contact.phone.href}>{contact.phone.label}</a><CopyButton value={contact.phone.label} label="phone number" /></div></div>
      <div><p className="contact-label">Based in</p><p>{contact.location}</p></div>
      <div><p className="contact-label">Online</p><ActionLink href={contact.linkedin} kind="external" variant="text">LinkedIn</ActionLink></div>
      <div><p className="contact-label">CVs</p>{cvs.map(cv => <ActionLink key={cv.href} href={cv.href} kind="download" variant="text">{cv.label}</ActionLink>)}</div>
    </div>
  </section>;
}
