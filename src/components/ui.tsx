import type { CSSProperties, ReactNode } from 'react';

export type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'neutral';

export function Chip({ tone, children, style }: { tone: Tone; children: ReactNode; style?: CSSProperties }) {
  return (
    <span className={`chip chip-${tone}`} style={style}>
      {children}
    </span>
  );
}

interface PanelProps {
  title?: ReactNode;
  /** Small text right of the title. */
  aside?: ReactNode;
  gap?: number;
  padding?: string;
  className?: string;
  style?: CSSProperties;
  as?: 'section' | 'aside' | 'div';
  children: ReactNode;
}

export function Panel({ title, aside, gap, padding, className, style, as: Tag = 'section', children }: PanelProps) {
  return (
    <Tag className={`panel ${className ?? ''}`} style={{ gap, padding, ...style }}>
      {title !== undefined &&
        (aside !== undefined ? (
          <div className="panel-head">
            <h2 className="panel-title">{title}</h2>
            <span className="panel-aside">{aside}</span>
          </div>
        ) : (
          <h2 className="panel-title">{title}</h2>
        ))}
      {children}
    </Tag>
  );
}

export function KV({ label, value, tone, total }: { label: ReactNode; value: ReactNode; tone?: 'ok' | 'warn'; total?: boolean }) {
  return (
    <div className={`kv${total ? ' total' : ''}`}>
      <span>{label}</span>
      <span className={tone ? `tone-${tone}` : undefined}>{value}</span>
    </div>
  );
}

export function Fact({ label, value, style }: { label: ReactNode; value: ReactNode; style?: CSSProperties }) {
  return (
    <div className="fact">
      <span>{label}</span>
      <strong style={style}>{value}</strong>
    </div>
  );
}

export function Check({ label, checked, defaultChecked, onChange }: { label: ReactNode; checked?: boolean; defaultChecked?: boolean; onChange?: () => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} defaultChecked={defaultChecked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}
