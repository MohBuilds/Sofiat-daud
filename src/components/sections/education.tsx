import { credentials, education, skills } from "@/content/profile";

/** Education, skills and certifications in one compact section: two balanced columns under one heading. */
export function Education() {
  return <section id="education" className="education" aria-labelledby="education-heading">
    <h2 id="education-heading" className="section-title education-title">Education &amp; skills</h2>
    <div className="education-grid">
      <div className="education-col">
        <h3 className="sub-title">Education</h3>
        <ol className="study">
          {education.map(e => <li key={e.award}>
            <h4>{e.award}</h4>
            <p className="study-meta">{e.place} · {e.period}</p>
            {e.note && <p className="study-note">{e.note}</p>}
          </li>)}
        </ol>
      </div>
      <div className="education-col">
        <h3 className="sub-title">Skills</h3>
        <dl className="ledger">
          {skills.map(row => <div key={row.term} className="ledger-row"><dt>{row.term}</dt><dd>{row.detail.map(d => <span key={d}>{d}</span>)}</dd></div>)}
        </dl>
        <h3 className="sub-title">Certifications &amp; memberships</h3>
        <ul className="credentials">
          {credentials.map(c => <li key={c.name}><span className="credential-name">{c.name}</span>{c.detail && <span className="credential-detail"> · {c.detail}</span>}</li>)}
        </ul>
      </div>
    </div>
  </section>;
}
