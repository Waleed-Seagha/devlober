import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';

type Theme = 'dark' | 'choco';

interface ThemeContextValue {
  theme: Theme;
  isChoco: boolean;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => (typeof window !== 'undefined' ? ((localStorage.getItem('theme') as Theme) || 'dark') : 'dark'));

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'choco') {
      root.classList.remove('dark');
      root.classList.add('choco');
    } else {
      root.classList.remove('choco');
      root.classList.add('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, isChoco: theme === 'choco', toggleTheme: () => setTheme((p) => (p === 'choco' ? 'dark' : 'choco')), setTheme }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};


