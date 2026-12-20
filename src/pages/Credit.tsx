import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Check, Chip, Fact, KV, Panel } from '../components/ui';
import { creditCopy } from '../content/credit';
import { useCopy, useLang } from '../i18n';

type Outcome = 'approve' | 'adjust' | 'info' | 'decline';
const OUTCOMES: Outcome[] = ['approve', 'adjust', 'info', 'decline'];

/** The officer's unsecured approval mandate, in DKK. */
const MANDATE = 30000;
/** Highest limit the scorecard allows for this application, in DKK. */
const MODEL_MAX = 30000;
/** Number of policy rules (from the top) that pass; the rest are referrals. */
const PASSING_RULES = 6;
const BAND_COLORS = ['#A3261B', '#C46A1A', '#D9A13B', '#5E9E6E', '#1F6B42'];
const CURRENT_BAND = 2;
const LOG_DOTS = ['var(--ok)', '#D9A13B', 'var(--accent)'];

export function Credit() {
  const t = useCopy(creditCopy);
  const { kr } = useLang();

  const [outcome, setOutcome] = useState<Outcome>('adjust');
  const [limitInput, setLimitInput] = useState<string>('25000');
  const [done, setDone] = useState(false);

  const pick = (o: Outcome) => {
    setOutcome(o);
    setDone(false);
    if (o === 'approve') setLimitInput('40000');
    else if (o === 'info' || o === 'decline') setLimitInput('0');
    else if (!Number(limitInput)) setLimitInput('25000');
  };

  const limit = Number(limitInput) || 0;
  const granting = outcome === 'approve' || outcome === 'adjust';
  const overMandate = granting && limit > MANDATE;
  const ctaByOutcome: Record<Outcome, string> = { approve: t.ctaApprove, adjust: t.ctaAdjust + kr(limit), info: t.ctaInfo, decline: t.ctaDecline };
  const cta = overMandate ? t.ctaSecond : ctaByOutcome[outcome];
  const doneText = overMandate ? t.dSecond : outcome === 'info' ? t.dInfo : outcome === 'decline' ? t.dDecline : t.dApprove;

  return (
    <AppShell user={t.user}>
      <div className="page">
        <Panel style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="muted" style={{ fontSize: 13 }}>{t.caseMeta}</span>
            <h1 className="display" style={{ fontSize: 28 }}>{t.h1}</h1>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, auto))', gap: 32 }}>
            <Fact label={t.product} value="Mastercard Gold" />
            <Fact label={t.requested} value={kr(40000)} />
            <Fact label={t.advRec} value={kr(25000)} />
            <Fact label={t.modelMax} value={kr(MODEL_MAX)} />
          </div>
        </Panel>

        <div className="split">
          <div className="split-main">
            <Panel style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
              <div className="stack" style={{ gap: 4, flex: '0 0 auto' }}>
                <span className="muted small">{t.score}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <strong className="display" style={{ fontSize: 40 }}>612</strong>
                  <Chip tone="warn" style={{ fontSize: 13 }}>{t.band}</Chip>
                </div>
              </div>
              <div className="stack" style={{ flex: '1 1 320px', gap: 8 }}>
                <div className="bands">
                  {BAND_COLORS.map((c, i) => (
                    <span key={c} className={i === CURRENT_BAND ? 'current' : undefined} style={{ background: c }} />
                  ))}
                </div>
                <div className="bands muted small">
                  {t.bands.map((b) => <span key={b}>{b}</span>)}
                </div>
              </div>
              <div className="fact" style={{ flex: '0 0 auto' }}>
                <span>{t.pd}</span>
                <strong style={{ fontSize: 18 }}>{t.pdV}</strong>
              </div>
            </Panel>

            <Panel title={t.policy} aside={t.policySum}>
              <div className="scroll-x">
                <table className="dt">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: '42%' }}>{t.colRule}</th>
                      <th scope="col" style={{ width: '38%' }}>{t.colValue}</th>
                      <th scope="col" style={{ width: '20%', textAlign: 'right' }}>{t.colResult}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.rules.map(([rule, value], i) => (
                      <tr key={rule}>
                        <td>{rule}</td>
                        <td>{value}</td>
                        <td style={{ textAlign: 'right' }}>
                          {i < PASSING_RULES ? <Chip tone="ok">{t.pass}</Chip> : <Chip tone="warn">{t.refer}</Chip>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>

            <Panel title={t.log} gap={14}>
              {t.logItems.map(([title, sub], i) => (
                <div key={title} className="log-item">
                  <span className="log-dot" style={{ background: LOG_DOTS[i] }} />
                  <div className="stack" style={{ gap: 2 }}>
                    <strong>{title}</strong>
                    <span className="muted">{sub}</span>
                  </div>
                </div>
              ))}
              <div className="log-item">
                <span className="log-dot pending" />
                <div className="stack" style={{ gap: 2 }}>
                  <strong>{done ? t.recorded : t.waiting}</strong>
                  <span className="muted">{done ? t.recordedDate + cta : t.waitingSub}</span>
                </div>
              </div>
            </Panel>
          </div>

          <Panel as="aside" className="split-side" padding="24px" gap={18}>
            <h2 className="display" style={{ fontSize: 20 }}>{t.yourDecision}</h2>
            <fieldset className="stack" style={{ gap: 8 }}>
              <legend className="field-label" style={{ marginBottom: 8 }}>{t.outcome}</legend>
              {OUTCOMES.map((o, i) => (
                <label key={o} className={`option${outcome === o ? ' selected' : ''}`}>
                  <input type="radio" name="outcome" checked={outcome === o} onChange={() => pick(o)} />
                  <span>{t.opts[i]}</span>
                </label>
              ))}
            </fieldset>

            <label className="field">
              <span className="field-label">{t.approved}</span>
              <input
                className="input"
                style={{ fontSize: 16 }}
                type="number"
                step={1000}
                value={limitInput}
                onChange={(e) => {
                  setLimitInput(e.target.value);
                  setDone(false);
                }}
              />
            </label>

            {granting && (overMandate ? (
              <div className="notice notice-warn"><strong>{t.over1}</strong> {t.over2}</div>
            ) : (
              <div className="notice notice-ok">{t.within}</div>
            ))}

            <div>
              <KV label={t.rate} value={t.rateV} />
              <KV label={t.minPay} value={t.minPayV} />
              <KV label={t.fullUse} value={kr(Math.max(300, Math.round(limit * 0.03))) + t.perMonth} />
            </div>

            <fieldset className="stack" style={{ gap: 6 }}>
              <legend className="field-label" style={{ marginBottom: 6 }}>{t.conditions}</legend>
              {t.cond.map((c, i) => <Check key={c} label={c} defaultChecked={i < 2} />)}
            </fieldset>

            <label className="field">
              <span className="field-label">{t.reason}</span>
              <select className="input" style={{ fontSize: 14 }}>
                {t.reasons.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>

            {done && <div role="status" className="notice notice-info notice-strong">{doneText}</div>}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-lg" style={{ flex: '1 1 auto' }} onClick={() => setDone(true)}>{cta}</button>
              <Link to="/advisor" className="btn btn-secondary btn-lg" style={{ flex: '0 1 auto', padding: '13px 16px' }}>{t.back}</Link>
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
