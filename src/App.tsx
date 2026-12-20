import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useLang } from './i18n';
import { Advisor } from './pages/Advisor';
import { Credit } from './pages/Credit';
import { Fulfilment } from './pages/Fulfilment';
import { Journey } from './pages/Journey';

export function App() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Routes>
      <Route path="/" element={<Journey />} />
      <Route path="/advisor" element={<Advisor />} />
      <Route path="/credit" element={<Credit />} />
      <Route path="/fulfilment" element={<Fulfilment />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
