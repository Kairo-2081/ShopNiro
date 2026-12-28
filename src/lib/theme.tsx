import React from 'react';

export type Theme = 'dark' | 'light';

/**
 * Where a theme the visitor picked is kept. It is written only when they press the theme button, never on load.
 *
 * The old key, marketpulse_theme, was written on every page load. Everyone who visited while dark was the default had
 * 'dark' saved without choosing it, so they kept seeing dark after light became the default. That key can't tell a real
 * choice from a saved default, so it is dropped and the new key starts empty.
 */
const STORAGE_KEY = 'shopniro_theme';
const LEGACY_STORAGE_KEY = 'marketpulse_theme';

/** What a first-time visitor sees. A saved choice always wins over it. */
export const DEFAULT_THEME: Theme = 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({ theme: DEFAULT_THEME, toggleTheme: () => undefined });

function readStoredTheme(): Theme {
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage can be blocked; fall back to the default.
  }
  return DEFAULT_THEME;
}

/**
 * One theme for the whole page. It lives above both the app and the standalone policy pages, so the choice made in the
 * header of one is the choice every other screen shows.
 */
export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = React.useState<Theme>(readStoredTheme);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Only a press of the theme button is a choice worth remembering. Saving on load would pin today's default for
  // every visitor, so a later change of default would never reach them.
  const toggleTheme = React.useCallback(() => {
    setTheme((previous) => {
      const next: Theme = previous === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Not being able to remember the choice must not break the page.
      }
      return next;
    });
  }, []);
  const value = React.useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => React.useContext(ThemeContext);
