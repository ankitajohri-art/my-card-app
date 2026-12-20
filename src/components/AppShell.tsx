import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCopy } from '../i18n';
import { LangToggle } from './LangToggle';

const copy = {
  en: { app: 'Origination workbench', adv: 'Advisor', cred: 'Credit', bo: 'Back office', langLabel: 'Language' },
  da: { app: 'Ansøgningsbehandling', adv: 'Rådgiver', cred: 'Kredit', bo: 'Back office', langLabel: 'Sprog' },
};

interface Props {
  /** Signed-in user line shown on the right of the bar. */
  user: string;
  children: ReactNode;
}

/** Dark workbench top bar shared by the advisor, credit and back-office screens. */
export function AppShell({ user, children }: Props) {
  const t = useCopy(copy);
  return (
    <div style={{ minHeight: '100vh' }}>
      <header className="topbar">
        <div className="topbar-left">
          <Link to="/" className="topbar-brand">
            {t.app}
          </Link>
          <nav>
            <NavLink to="/advisor">{t.adv}</NavLink>
            <NavLink to="/credit">{t.cred}</NavLink>
            <NavLink to="/fulfilment">{t.bo}</NavLink>
          </nav>
        </div>
        <div className="topbar-right">
          <span className="topbar-user">{user}</span>
          <LangToggle label={t.langLabel} variant="dark" />
        </div>
      </header>
      {children}
    </div>
  );
}
