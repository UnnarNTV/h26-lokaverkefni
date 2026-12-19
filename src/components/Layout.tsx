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
        <div className="container">
          <p>{printOpening()}</p>
          <div className="footer-container">
            <div className="info-container">
              <h4>Opnunartímar</h4>
              <p>Mán–fim 11:30–21:00</p>
              <p>Fös–lau 11:30–22:00</p>
              <p>Sun 12:00–21:00</p>
            </div>
            <div className="info-container">
              <h4>Nordic Bites</h4>
              <p>Matarvegur 12 101 Rreykjavík</p>
              <p>
                <a href="tel:555-4321">+354 555 4321</a>
              </p>
              <p>
                <a href="mailto:info@nordicbites.is">info@nordicbites.is</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
      <Toaster position="bottom-center" />
    </>
  );
}
