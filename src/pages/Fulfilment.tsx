import { AppShell } from '../components/AppShell';
import { Check, Chip, KV, Panel } from '../components/ui';
import { fulfilmentCopy } from '../content/fulfilment';
import { useCopy, useLang } from '../i18n';

/** Index of the step in progress; earlier steps are done. */
const CURRENT_STEP = 3;
/** How many agreement checks are already ticked. */
const CHECKS_DONE = 3;

export function Fulfilment() {
  const t = useCopy(fulfilmentCopy);
  const { kr } = useLang();
  const limit = kr(25000);

  return (
    <AppShell user={t.user}>
      <div className="page">
        <section style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="muted" style={{ fontSize: 13 }}>{t.caseMeta}</span>
            <h1 className="display" style={{ fontSize: 28 }}>{`${t.h1a} · Sofie Nielsen · Mastercard Gold · ${limit}`}</h1>
          </div>
          <Chip tone="info" style={{ fontSize: 14, padding: '6px 12px' }}>{t.stepChip}</Chip>
        </section>

        <div className="split">
          <Panel title={t.stepsTitle} className="split-side" padding="24px" gap={14}>
            <ol className="steps">
              {t.steps.map(([title, sub], i) => (
                <li key={title} className={i < CURRENT_STEP ? 'done' : i === CURRENT_STEP ? 'current' : undefined}>
                  <span className="step-num">{i + 1}</span>
                  <div className="stack" style={{ gap: 2 }}>
                    <strong>{title}</strong>
                    <span className="muted">{sub}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

          <div className="split-main">
            <div className="auto-grid">
              <Panel title={t.check} gap={10}>
                {t.checks.map((c, i) => <Check key={c} label={c} defaultChecked={i < CHECKS_DONE} />)}
              </Panel>
              <Panel title={t.setup} gap={4}>
                <div>
                  <KV label={t.k1} value="MC-GOLD-DK" />
                  <KV label={t.k2} value={limit} />
                  <KV label={t.k3} value={t.rateV} />
                  <KV label={t.k4} value={t.k4v} />
                  <KV label={t.k5} value="SOFIE NIELSEN" />
                  <KV label={t.k6} value={t.k6v} />
                  <KV label={t.k7} value="Apple Pay, Google Pay, MobilePay" />
                </div>
              </Panel>
            </div>

            <div className="actions">
              <button type="button" className="btn btn-caution">{t.ret}</button>
              <button type="button" className="btn btn-primary">{t.go}</button>
            </div>

            <Panel title={t.exc} aside={t.excSub}>
              <div className="scroll-x">
                <table className="dt dt-top">
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: '22%' }}>{t.cCase}</th>
                      <th scope="col" style={{ width: '50%' }}>{t.cExc}</th>
                      <th scope="col" style={{ width: '12%' }}>{t.cAge}</th>
                      <th scope="col" style={{ width: '16%' }}>{t.cOwner}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.exceptions.map((e) => (
                      <tr key={e.id}>
                        <td>
                          <strong>{e.id}</strong>
                          <br />
                          <span className="muted">{e.who}</span>
                        </td>
                        <td>{e.text}</td>
                        <td>{e.age}</td>
                        <td>{e.owner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
