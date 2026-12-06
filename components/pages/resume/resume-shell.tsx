import { Chivo_Mono } from 'next/font/google';
import Head from 'next/head';
import { type FC, type ReactNode, useEffect, useState } from 'react';

import PixelWallpaper from './pixel-wallpaper';
import styles from './resume.module.css';

const chivoMono = Chivo_Mono({
  variable: '--resume-mono',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
});

type Theme = 'dark' | 'light';
const STORAGE_KEY = 'resume-theme';

// -----------------------------------------------------------------------------
// Component: themed surface for the resume (dark by default, optional paper theme)
// -----------------------------------------------------------------------------

const ResumeShell: FC<{ children?: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {
      // storage unavailable: keep the dark default
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  return (
    <div className={`${styles.shell} ${chivoMono.variable}`} data-theme={theme}>
      <Head>
        {/* Platypi isn't in this Next version's next/font catalog, so it loads from Google Fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Platypi:wght@300;400;600&display=swap"
          rel="stylesheet"
        />
      </Head>
      <PixelWallpaper theme={theme} />
      <div className={styles.inner}>
        <div className={styles.toolbar}>
          <span>~/resume</span>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? '◐ dark' : '◑ light'}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default ResumeShell;
