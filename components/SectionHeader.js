// Shared section header for the India / global pages (the Saudi pages adopt it when they are ported).
// Built only from the design-system classes (.eyebrow, .display / .h1 / .h2, .lead) and the .section-header rules in globals.css:
//   eyebrow -> title 16px, title -> lead 24px, header -> content 48px. Weight 700 (from the type classes). Logical alignment only (text-align start / center), so it is RTL-safe.
//
//   eyebrow  small label above the title                          title   the heading text (a string, or nodes)
//   accent   words rendered in coral at the END of the title      lead    the sentence under the title
//   align    'start' | 'center' | 'split' (title start, lead end)                                   as      'h1' | 'h2' (default 'h2')
//   size     'display' | 'h1' | 'h2' (default 'h2')               id      id of the heading (or of the eyebrow when there is no title)
//   className  extra classes on the wrapper. Use `!mb-0` when the header is not followed by full-width content (side-by-side layouts).
const SIZES = { display: 'display', h1: 'h1', h2: 'h2' };

export default function SectionHeader({ eyebrow, title, accent, lead, align = 'start', as: Tag = 'h2', size = 'h2', id, className = '' }) {
  const center = align === 'center';
  const hasTitle = Boolean(title || accent);
  if (align === 'split') {
    // Split header: eyebrow + title on the start side, the lead on the end side, one row, bottom-aligned (stacked on small screens).
    return (
      <div className={`section-header is-split${className ? ` ${className}` : ''}`}>
        <div>
          {eyebrow && <p id={hasTitle ? undefined : id} className="eyebrow sh-eyebrow">{eyebrow}</p>}
          {hasTitle && (
            <Tag id={id} className={`${SIZES[size] || 'h2'} sh-title text-ink`}>
              {title}
              {title && accent ? ' ' : null}
              {accent && <span className="sh-accent">{accent}</span>}
            </Tag>
          )}
        </div>
        {lead && <p className="lead sh-lead">{lead}</p>}
      </div>
    );
  }
  return (
    <div className={`section-header${center ? ' is-center' : ''}${className ? ` ${className}` : ''}`}>
      {eyebrow && <p id={hasTitle ? undefined : id} className="eyebrow sh-eyebrow">{eyebrow}</p>}
      {hasTitle && (
        <Tag id={id} className={`${SIZES[size] || 'h2'} sh-title text-ink`}>
          {title}
          {title && accent ? ' ' : null}
          {accent && <span className="sh-accent">{accent}</span>}
        </Tag>
      )}
      {lead && <p className="lead sh-lead">{lead}</p>}
    </div>
  );
}
