import { Link, NavLink, Outlet } from "react-router";
import logo from "../assets/nordic-leaf-logo.png";
import { useThemeContext } from "../hooks/useThemeContext";
import { Moon, Sun } from "lucide-react";
import { printOpening } from "../support/opening";
import { Toaster } from "sonner";

export function Layout() {
  const { theme, switchTheme } = useThemeContext();
  return (
    <>
      <header className={theme}>
        <div className="upper-row container">
          <div></div>
          <img
            className="logo"
            src={logo}
            alt="Golden leaf Nordic Bites logo"
          />
          <button
            className={`theme-button ${theme}`}
            aria-label="Dark/Light theme switch button"
            onClick={switchTheme}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
        <nav>
          <NavLink to="/" end className={theme}>
            Heim
          </NavLink>
          <NavLink to="/matsedill" className={theme}>
            Matseðill
          </NavLink>
          <NavLink to="/um-okkur" className={theme}>
            Um okkur
          </NavLink>
          <NavLink to="/hafa-samband" className={theme}>
            Hafðu samband
          </NavLink>
        </nav>
      </header>
      <main className={theme}>
        <Outlet />
      </main>
      <footer className={theme}>
        <p>&copy; 2026 - Unnar Freyr Hlynsson</p>
        <p>{printOpening()}</p>
      </footer>
      <Toaster position="bottom-center" />
    </>
  );
}
