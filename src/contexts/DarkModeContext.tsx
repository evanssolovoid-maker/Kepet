import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DarkModeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

export function DarkModeProvider({ children }: { children: ReactNode }) {
  const getSystemPreference = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  const getStoredPreference = () => {
    if (typeof window === 'undefined') return null;
    const saved = localStorage.getItem('kepet-dark-mode');
    if (saved === null) return null;
    return saved === 'true';
  };

  const storedPreference = getStoredPreference();

  const [darkMode, setDarkMode] = useState<boolean>(
    storedPreference ?? getSystemPreference()
  );
  const [hasUserPreference, setHasUserPreference] = useState<boolean>(
    storedPreference !== null
  );

  // Listen to system preference changes (only if user hasn't set a preference)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (!hasUserPreference) {
        setDarkMode(event.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [hasUserPreference]);

  // Apply dark mode class and save preference
  useEffect(() => {
    if (typeof document === 'undefined') return;
    
    // Apply or remove dark class
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Set CSS variable for theme
    document.documentElement.style.setProperty(
      '--kepet-theme',
      darkMode ? 'dark' : 'light'
    );

    // Save to localStorage if user has set a preference
    if (hasUserPreference) {
      localStorage.setItem('kepet-dark-mode', String(darkMode));
    }
  }, [darkMode, hasUserPreference]);

  const toggleDarkMode = () => {
    setHasUserPreference(true);
    setDarkMode((prev) => !prev);
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
}


