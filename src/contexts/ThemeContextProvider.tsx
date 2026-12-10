import { type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>(
    "nordic-bites-theme",
    "dark",
  );

  function switchTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider value={{ theme, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
