import { createContext } from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const THEMES = {
    dark: 'dark',
    light: 'light',
} as const;

export type THEME_ENUM = keyof typeof THEMES;

interface ThemeContextType {
    theme: THEME_ENUM;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
