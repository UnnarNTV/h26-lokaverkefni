import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export function useThemeContext() {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) throw new Error("You must use themeContextProvider!");

  return themeContext;
}
