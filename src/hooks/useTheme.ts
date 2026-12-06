import { useEffect, useState } from 'react';
import { themeStorageKey } from '../content/portfolio';

export type Theme = 'light' | 'dark';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.add('portfolio-root');
    document.body.classList.add('portfolio-body');

    return () => {
      document.documentElement.classList.remove('portfolio-root');
      document.body.classList.remove('portfolio-body');
      delete document.body.dataset.portfolioTheme;
    };
  }, []);

  useEffect(() => {
    document.body.dataset.portfolioTheme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  return { theme, setTheme };
};
