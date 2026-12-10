import { Link, NavLink, Outlet } from "react-router";
import logo from "../assets/nordic-leaf-logo.png";
import { useThemeContext } from "../hooks/useThemeContext";

export function Layout() {
  const { theme, switchTheme } = useThemeContext();
  return (
    <>
      <header className={theme}>
        <img className="logo" src={logo} alt="Golden leaf Nordic Bites logo" />
        <button onClick={switchTheme}>{theme}</button>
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
      </footer>
    </>
  );
}
