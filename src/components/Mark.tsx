export function Mark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mark ${compact ? "mark--compact" : ""}`} aria-label="Isis Project">
      <span className="mark__index">IP / 01</span>
      <span className="mark__name">ISIS PROJECT</span>
      {!compact && <span className="mark__line">Research instrument for restorative form</span>}
    </div>
  );
}
