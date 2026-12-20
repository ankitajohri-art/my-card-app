import { Link } from 'react-router-dom';
import { LangToggle } from '../components/LangToggle';
import { Chip } from '../components/ui';
import { journeyCopy } from '../content/journey';
import { useCopy } from '../i18n';

/** Stage index (0-based) highlighted in the blueprint: the credit decision. */
const FOCUS_STAGE = 2;

export function Journey() {
  const t = useCopy(journeyCopy);

  return (
    <div className="journey">
      <div className="journey-inner">
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <LangToggle label={t.langLabel} variant="light" />
        </div>

        <header className="journey-header">
          <div className="stack" style={{ gap: 12, maxWidth: 780 }}>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display" style={{ fontSize: 48, lineHeight: 1.05 }}>{t.h1}</h1>
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.55 }}>{t.lead}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link to="/advisor" className="btn btn-primary">{t.navAdv}</Link>
            <Link to="/credit" className="btn btn-secondary">{t.navCred}</Link>
            <Link to="/fulfilment" className="btn btn-secondary">{t.navBo}</Link>
          </div>
        </header>

        <section className="principles">
          {t.principles.map((p) => (
            <div key={p.title} className="panel" style={{ padding: 20, gap: 6 }}>
              <p style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</p>
              <p className="muted" style={{ lineHeight: 1.5 }}>{p.text}</p>
            </div>
          ))}
        </section>

        <section className="stack" style={{ gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
            <h2 className="display" style={{ fontSize: 26 }}>{t.bpTitle}</h2>
            <p className="muted">{t.bpSub}</p>
          </div>
          <div className="scroll-x">
            <table className="blueprint">
              <thead>
                <tr>
                  <th scope="col" className="blueprint-lane-head" style={{ width: '10%' }}>{t.lane}</th>
                  {t.stages.map((stage, i) => (
                    <th key={stage} scope="col" className={i === FOCUS_STAGE ? 'focus' : undefined} style={{ width: i === 6 ? '12%' : '13%' }}>
                      <div className="stack" style={{ gap: 2 }}>
                        <span className="stage-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="stage-name">{stage}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.lanes.map((lane) => (
                  <tr key={lane.name}>
                    <th scope="row">{lane.name}</th>
                    {lane.cells.map((cell, i) => (
                      <td key={i} className={[i === FOCUS_STAGE ? 'focus' : '', cell ? '' : 'empty'].join(' ').trim() || undefined}>
                        {cell ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="two-col">
          <div className="panel" style={{ padding: 24, gap: 16 }}>
            <h2 className="display" style={{ fontSize: 20 }}>{t.routes}</h2>
            <div className="stack" style={{ gap: 12 }}>
              {t.routeList.map((r) => (
                <div key={r.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Chip tone={r.tone} style={{ flex: 'none', padding: '4px 10px' }}>{r.label}</Chip>
                  <p className="muted" style={{ lineHeight: 1.5 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="panel" style={{ padding: 24, gap: 16 }}>
            <h2 className="display" style={{ fontSize: 20 }}>{t.rules}</h2>
            <div className="rule-grid">
              {t.ruleList.map((r) => (
                <p key={r.b}>
                  <strong style={{ color: 'var(--ink)' }}>{r.b}</strong> {r.text}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
