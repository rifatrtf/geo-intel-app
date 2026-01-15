import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "ocean" | "forest" | "sunset" | "contrast";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme?: () => void;
  switchable: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  switchable?: boolean;
}

const themeColors: Record<Theme, Record<string, string>> = {
  dark: {
    '--background': 'oklch(0.10 0.008 260)',
    '--foreground': 'oklch(0.95 0.008 260)',
    '--card': 'oklch(0.15 0.010 260)',
    '--card-foreground': 'oklch(0.95 0.008 260)',
    '--accent': 'oklch(0.65 0.230 280)',
    '--secondary': 'oklch(0.65 0.230 280)',
    '--muted': 'oklch(0.22 0.010 260)',
    '--muted-foreground': 'oklch(0.70 0.015 260)',
    '--border': 'oklch(0.22 0.010 260)',
    '--input': 'oklch(0.18 0.008 260)',
  },
  light: {
    '--background': 'oklch(1 0 0)',
    '--foreground': 'oklch(0.20 0.02 260)',
    '--card': 'oklch(1 0 0)',
    '--card-foreground': 'oklch(0.20 0.02 260)',
    '--accent': 'oklch(0.62 0.214 259.815)',
    '--secondary': 'oklch(0.62 0.214 259.815)',
    '--muted': 'oklch(0.96 0.001 0)',
    '--muted-foreground': 'oklch(0.55 0.016 260)',
    '--border': 'oklch(0.92 0.004 0)',
    '--input': 'oklch(0.96 0.001 0)',
  },
  ocean: {
    '--background': 'oklch(0.08 0.010 240)',
    '--foreground': 'oklch(0.95 0.010 240)',
    '--card': 'oklch(0.12 0.012 240)',
    '--card-foreground': 'oklch(0.95 0.010 240)',
    '--accent': 'oklch(0.68 0.240 200)',
    '--secondary': 'oklch(0.65 0.235 210)',
    '--muted': 'oklch(0.20 0.012 240)',
    '--muted-foreground': 'oklch(0.70 0.015 240)',
    '--border': 'oklch(0.20 0.012 240)',
    '--input': 'oklch(0.15 0.010 240)',
  },
  forest: {
    '--background': 'oklch(0.10 0.008 140)',
    '--foreground': 'oklch(0.95 0.008 140)',
    '--card': 'oklch(0.14 0.010 140)',
    '--card-foreground': 'oklch(0.95 0.008 140)',
    '--accent': 'oklch(0.65 0.220 140)',
    '--secondary': 'oklch(0.62 0.210 150)',
    '--muted': 'oklch(0.22 0.010 140)',
    '--muted-foreground': 'oklch(0.70 0.015 140)',
    '--border': 'oklch(0.22 0.010 140)',
    '--input': 'oklch(0.18 0.008 140)',
  },
  sunset: {
    '--background': 'oklch(0.12 0.010 30)',
    '--foreground': 'oklch(0.95 0.010 30)',
    '--card': 'oklch(0.16 0.012 30)',
    '--card-foreground': 'oklch(0.95 0.010 30)',
    '--accent': 'oklch(0.68 0.240 30)',
    '--secondary': 'oklch(0.65 0.235 50)',
    '--muted': 'oklch(0.25 0.010 30)',
    '--muted-foreground': 'oklch(0.70 0.015 30)',
    '--border': 'oklch(0.25 0.010 30)',
    '--input': 'oklch(0.20 0.010 30)',
  },
  contrast: {
    '--background': 'oklch(0.05 0.005 0)',
    '--foreground': 'oklch(0.98 0.005 0)',
    '--card': 'oklch(0.10 0.008 0)',
    '--card-foreground': 'oklch(0.98 0.005 0)',
    '--accent': 'oklch(0.75 0.280 50)',
    '--secondary': 'oklch(0.75 0.280 200)',
    '--muted': 'oklch(0.20 0.008 0)',
    '--muted-foreground': 'oklch(0.80 0.010 0)',
    '--border': 'oklch(0.25 0.010 0)',
    '--input': 'oklch(0.15 0.008 0)',
  },
};

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  switchable = true,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (switchable) {
      const stored = localStorage.getItem("rtf-geo-theme") as Theme | null;
      return stored || defaultTheme;
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all theme classes
    root.classList.remove('light', 'dark', 'ocean', 'forest', 'sunset', 'contrast');
    
    // Add current theme class
    if (theme !== 'light') {
      root.classList.add(theme);
    }

    // Apply theme colors
    const colors = themeColors[theme];
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    if (switchable) {
      localStorage.setItem("rtf-geo-theme", theme);
    }
  }, [theme, switchable]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = switchable
    ? () => {
        const themes: Theme[] = ['dark', 'light', 'ocean', 'forest', 'sunset', 'contrast'];
        const currentIndex = themes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
      }
    : undefined;

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, switchable }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
