import { chapters } from "@/content/fieldwork";
import { formatPeriodShort, monthIndex, shortMonthYear } from "@/lib/dates";

/** Roles over time, drawn from the same dates as the chapters below. Each row jumps to its chapter. */
export function Timeline() {
  const today = new Date();
  const nowIndex = today.getFullYear() * 12 + today.getMonth();
  const roles = [...chapters].sort((a, b) => monthIndex(a.start) - monthIndex(b.start));
  const first = monthIndex(roles[0].start);
  const span = nowIndex - first + 1;
  const at = (index: number) => ((index - first) / span) * 100;

  // A hairline and a label at each January inside the range, plus the first month and "now".
  const years: { label: string; left: number }[] = [];
  for (let year = Math.floor(first / 12) + 1; year * 12 <= nowIndex; year++) years.push({ label: String(year), left: at(year * 12) });

  return <div className="timeline-wrap">
    <div>
      <div className="timeline-axis" aria-hidden="true">
        <span />
        <div className="timeline-scale">
          <span style={{ left: 0 }}>{shortMonthYear(first)}</span>
          {years.map(year => <span key={year.label} style={{ left: `${year.left}%` }}>{year.label}</span>)}
          <span style={{ left: "100%" }}>now</span>
        </div>
      </div>
      <ol className="timeline" aria-label="Roles over time">
        {roles.map(role => {
          const end = role.end ? monthIndex(role.end) : nowIndex;
          return <li key={role.id}>
            <a href={`#role-${role.id}`}>
              <span className="timeline-label">
                <span className="timeline-role">{role.role}</span>
                <span className="timeline-meta">{role.organisationShort}<span className="sr-only">, {formatPeriodShort(role.start, role.end)}</span></span>
              </span>
              <span className="timeline-track" aria-hidden="true">
                {years.map(year => <i key={year.label} style={{ left: `${year.left}%` }} />)}
                <span className="timeline-bar" data-current={role.end ? undefined : true} style={{ left: `${at(monthIndex(role.start))}%`, width: `${((end - monthIndex(role.start) + 1) / span) * 100}%` }} />
              </span>
            </a>
          </li>;
        })}
      </ol>
    </div>
  </div>;
}
