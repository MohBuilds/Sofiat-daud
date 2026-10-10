/** Renders "[coded phrase]" spans as highlighter marks, the way a transcript is coded during thematic analysis. */
export function Coded({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return <>{parts.map((part, i) => part.startsWith("[") ? <mark key={i} className="code" data-reveal>{part.slice(1, -1)}</mark> : part)}</>;
}
