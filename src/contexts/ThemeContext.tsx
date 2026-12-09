import { createContext } from "react";

export type Theme = "light" | "dark";

type ThemeValues = {
  theme: Theme;
  switchTheme: () => void;
};

export const ThemeContext = createContext<ThemeValues | null>(null);
