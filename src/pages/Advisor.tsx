import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Check, Chip, Fact, KV, Panel, type Tone } from '../components/ui';
import { advisorCopy, type QueueStatus } from '../content/advisor';
import { useCopy, useLang } from '../i18n';

const STATUS_TONE: Record<QueueStatus, Tone> = { review: 'info', docs: 'warn', neu: 'neutral', appr: 'ok', sla: 'bad' };

const QUEUE: { name: string; status: QueueStatus; product: string | null; amount: number }[] = [
  { name: 'Sofie Nielsen', status: 'review', product: 'Mastercard Gold', amount: 40000 },
  { name: 'Anders Holm', status: 'docs', product: 'Mastercard Standard', amount: 15000 },
  { name: 'Laila Ahmadi', status: 'neu', product: null, amount: 25000 },
  { name: 'Jonas Bech', status: 'appr', product: 'Mastercard Gold', amount: 30000 },
  { name: 'Freja Lund', status: 'sla', product: 'Mastercard Standard', amount: 10000 },
];

/** Journey position for this case: step 0 done, step 1 (advisor review) current. */
const CURRENT_STEP = 1;

const CHECK_KEYS = ['id', 'purpose', 'budget', 'fit', 'cost', 'docs'] as const;
type CheckKey = (typeof CHECK_KEYS)[number];

export function Advisor() {
  const t = useCopy(advisorCopy);
  const { kr, num } = useLang();

  const [done, setDone] = useState<Record<CheckKey, boolean>>({ id: true, purpose: true, budget: true, fit: false, cost: false, docs: true });
  const [limit, setLimit] = useState('25000');
  const [comment, setComment] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const doneCount = CHECK_KEYS.filter((k) => done[k]).length;
  const limitNum = Number(limit.replace(/[^0-9]/g, '')) || 0;

  return (
    <AppShell user={t.user}>
      <div className="advisor-layout">
        <aside className="advisor-queue">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h2 className="panel-title">{t.queue}</h2>
            <span className="muted" style={{ fontSize: 13 }}>{t.open}</span>
          </div>
          {QUEUE.map((q, i) => (
            <div key={q.name} className={`queue-item${i === 0 ? ' selected' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong>{q.name}</strong>
                <Chip tone={STATUS_TONE[q.status]} style={{ padding: '2px 8px', fontWeight: 600 }}>{t.st[q.status]}</Chip>
              </div>
              <span className="muted">{(q.product ?? t.debitCredit) + ' · ' + kr(q.amount)}</span>
              <span className="muted small">{t.meta[i]}</span>
            </div>
          ))}
        </aside>

        <main className="split-main">
          <Panel padding="24px" gap={20}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
              <div className="stack" style={{ gap: 6 }}>
                <span className="muted" style={{ fontSize: 13 }}>{t.caseMeta}</span>
                <h1 className="display" style={{ fontSize: 30 }}>Sofie Nielsen</h1>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Chip tone="ok" style={{ fontSize: 13 }}>{t.mitid}</Chip>
                  <Chip tone="neutral" style={{ fontSize: 13 }}>CPR 120589-XXXX</Chip>
                  <Chip tone="neutral" style={{ fontSize: 13 }}>{t.since}</Chip>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, alignSelf: 'center' }}>
                <Fact label={t.product} value="Mastercard Gold" />
                <Fact label={t.requested} value={kr(40000)} />
                <Fact label={t.prescore} value={t.band} style={{ color: 'var(--warn)' }} />
              </div>
            </div>
            <ol className="progress">
              {t.steps.map((label, i) => (
                <li key={label} className={i < CURRENT_STEP ? 'done' : i === CURRENT_STEP ? 'current' : undefined}>
                  <span />
                  <span>{label}</span>
                </li>
              ))}
            </ol>
          </Panel>

          <div className="auto-grid">
            <Panel title={t.kyc} gap={8}>
              <div>
                <KV label={t.addr} value="Engvej 14, 2610 Rødovre" />
                <KV label={t.household} value={t.householdV} />
                <KV label={t.employment} value={t.employmentV} />
                <KV label={t.pep} value={t.noMatch} tone="ok" />
                <KV label={t.purpose} value={t.purposeV} />
                <KV label={t.kycDate} value={t.kycDateV} />
              </div>
            </Panel>

            <Panel title={t.income} aside={<span className="small">{t.skat}</span>} gap={8}>
              <div>
                <KV label={t.gross} value={kr(486000)} />
                <KV label={t.net} value={kr(52300)} />
                <KV label={t.mortgage} value={kr(1850000)} />
                <KV label={t.car} value={kr(92000)} />
                <KV label="RKI / Debitor Registret" value={t.notReg} tone="ok" />
                <KV label={t.debtF} value={t.debtFV} tone="warn" />
              </div>
            </Panel>

            <Panel title={t.budget} aside={<span className="small">{t.perMonth}</span>}>
              <div>
                <KV label={t.bNet} value={num(52300)} />
                <KV label={t.bHousing} value={`−${num(17400)}`} />
                <KV label={t.bLoans} value={`−${num(3100)}`} />
                <KV label={t.bOther} value={`−${num(9600)}`} />
                <KV label={t.disp} value={kr(22200)} total />
              </div>
              <div className="stack" style={{ gap: 6 }}>
                <div className="meter"><div style={{ width: '68%' }} /></div>
                <span className="muted small">{t.minimum}</span>
              </div>
            </Panel>

            <Panel title={t.checklist} aside={`${doneCount} ${t.of} ${CHECK_KEYS.length} ${t.doneWord}`}>
              {CHECK_KEYS.map((k, i) => (
                <Check key={k} label={t.checks[i]} checked={done[k]} onChange={() => setDone({ ...done, [k]: !done[k] })} />
              ))}
            </Panel>
          </div>

          <Panel title={t.rec} padding="24px" gap={16}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              <label className="field" style={{ flex: '0 1 220px' }}>
                <span className="field-label">{t.recLimit}</span>
                <input className="input" type="text" inputMode="numeric" value={limit} onChange={(e) => setLimit(e.target.value)} />
              </label>
              <label className="field" style={{ flex: '1 1 360px' }}>
                <span className="field-label">{t.comment}</span>
                <textarea className="input" rows={3} value={comment ?? t.commentV} onChange={(e) => setComment(e.target.value)} />
              </label>
            </div>
            {sent && (
              <div role="status" className="notice notice-ok notice-strong">
                {t.sent1 + kr(limitNum) + t.sent2}
              </div>
            )}
            <div className="actions">
              <button type="button" className="btn btn-danger">{t.decline}</button>
              <button type="button" className="btn btn-secondary">{t.reqDocs}</button>
              <button type="button" className="btn btn-primary" disabled={doneCount < CHECK_KEYS.length || sent} onClick={() => setSent(true)}>
                {t.send}
              </button>
            </div>
          </Panel>
        </main>
      </div>
    </AppShell>
  );
}
