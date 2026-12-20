import { useEffect } from 'react';
import { useLang } from './i18n';
import { Advisor } from './pages/Advisor';
import { Credit } from './pages/Credit';
import { Fulfilment } from './pages/Fulfilment';
import { Journey } from './pages/Journey';
import { useRoute } from './router';

const PAGES = { journey: Journey, advisor: Advisor, credit: Credit, fulfilment: Fulfilment };

export function App() {
  const { lang } = useLang();
  const route = useRoute();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const Page = PAGES[route];
  return <Page />;
}
