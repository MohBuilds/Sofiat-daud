import { ArrowUpRight, ChevronDown } from "lucide-react";
import { contact } from "@/content/site";
import { dissertation, writing, type WritingItem } from "@/content/writing";
import { ActionLink } from "@/components/ui/action-link";
import { Adire } from "@/components/ui/adire";

const meta = (item: WritingItem) => [item.kind, item.date, item.source].filter(Boolean).join(" · ");

/** The dissertation opens in place as a native disclosure, so it works by keyboard and screen reader without script. */
function DissertationSummary() {
  return <details className="dissertation">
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
  </details>;
}

export function Writing() {
  return <section id="writing" className="writing" data-field="indigo" aria-labelledby="writing-heading">
    <Adire cols={14} rows={1} seed={4} className="writing-band" />
    <div className="split writing-inner">
      <h2 id="writing-heading" className="section-title col-rail">Writing &amp; research</h2>
      <ul className="writing-list col-main">
        {writing.map(item => <li key={item.href}><a href={item.href} target="_blank" rel="noopener noreferrer">
          <span className="writing-title">{item.title}</span>
          <span className="writing-meta">{meta(item)}</span>
          <ArrowUpRight className="writing-icon" size={20} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a></li>)}
        <li><DissertationSummary /></li>
      </ul>
    </div>
  </section>;
}
