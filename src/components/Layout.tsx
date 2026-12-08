import { Link, NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/matsedill">Menu</NavLink>
          <NavLink to="/um-okkur">About Us</NavLink>
          <NavLink to="/hafa-samband">Contact Us</NavLink>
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
