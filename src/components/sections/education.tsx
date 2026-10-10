import { credentials, education } from "@/content/profile";

export function Education() {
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
