import { useState, useEffect, useRef } from 'react';

export function useDarkMode() {
  const [isDark, setIsDark] = useState(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    const initialDark =
      saved !== null
        ? JSON.parse(saved)
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
    initializedRef.current = true;
    setIsDark(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
  }, []);

  useEffect(() => {
    if (!initializedRef.current) return;
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('darkMode', JSON.stringify(isDark));
  }, [isDark]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (localStorage.getItem('darkMode') === null) {
        setIsDark(e.matches);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return [isDark, setIsDark];
}
