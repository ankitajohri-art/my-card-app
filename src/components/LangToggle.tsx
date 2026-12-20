import { useLang } from '../i18n';

interface Props {
  label: string;
  variant: 'light' | 'dark';
}

export function LangToggle({ label, variant }: Props) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={label} className={`lang-toggle ${variant}`}>
      <button type="button" aria-pressed={lang === 'da'} onClick={() => setLang('da')}>
        Dansk
      </button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        English
      </button>
    </div>
  );
}
