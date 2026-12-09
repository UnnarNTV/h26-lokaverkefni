import { Link, NavLink, Outlet } from "react-router";
import logo from "../assets/nordic-leaf-logo.png";

export function Layout() {
  return (
    <>
      <header>
        <img className="logo" src={logo} alt="Golden leaf company logo" />
        <nav>
          <NavLink to="/" end>
            Heim
          </NavLink>
          <NavLink to="/matsedill">Matseðill</NavLink>
          <NavLink to="/um-okkur">Um okkur</NavLink>
          <NavLink to="/hafa-samband">Hafðu samband</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2026 - Unnar Freyr Hlynsson</p>
      </footer>
    </>
  );
}
