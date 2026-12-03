// Shared section heading (eyebrow, title, optional sub-line) so every India / global / NZ section opens the same way.
export default function SectionHeading({ eyebrow, title, sub, id, className = '' }) {
  return (
    <div className={`ph-head ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {sub && <p className="ph-sub ph-left">{sub}</p>}
    </div>
  );
}
