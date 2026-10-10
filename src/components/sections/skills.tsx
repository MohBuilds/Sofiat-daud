import { skills } from "@/content/profile";

export function Skills() {
  return <section id="skills" className="skills" aria-labelledby="skills-heading">
    <div className="split">
      <h2 id="skills-heading" className="section-title col-rail">Skills</h2>
      <dl className="ledger col-main">
        {skills.map(row => <div key={row.term} className="ledger-row"><dt>{row.term}</dt><dd>{row.detail.map(d => <span key={d}>{d}</span>)}</dd></div>)}
      </dl>
    </div>
  </section>;
}
