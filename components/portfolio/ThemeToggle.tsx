'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function subscribe(onThemeChange: () => void) {
  window.addEventListener('portfolio-theme-change', onThemeChange);
  return () => window.removeEventListener('portfolio-theme-change', onThemeChange);
}

function getServerTheme(): Theme {
  return 'light';
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  function toggleTheme() {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'dark' ? '#1d1f24' : '#fcfcfc'
    );
    window.dispatchEvent(new Event('portfolio-theme-change'));
  }

  return (
    <button
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-pressed={theme === 'dark'}
      className="theme-toggle"
      data-od-id="theme-toggle"
      onClick={toggleTheme}
      type="button"
    >
      {theme === 'dark' ? (
        <Sun aria-hidden="true" size={15} strokeWidth={1.5} />
      ) : (
        <Moon aria-hidden="true" size={15} strokeWidth={1.5} />
      )}
    </button>
  );
}
