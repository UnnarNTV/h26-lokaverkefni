import { useThemeContext } from "../hooks/useThemeContext";
import { printOpening } from "../support/opening";

export function Footer() {
  const { theme } = useThemeContext();
  return (
    <footer className={theme}>
      <div className="container">
        <p>{printOpening()}</p>
        <div className="info-parent">
          <div className="info-items">
            <h4>Opnunartímar</h4>
            <p>Mán–fim 11:30–21:00</p>
            <p>Fös–lau 11:30–22:00</p>
            <p>Sun 12:00–21:00</p>
          </div>
          <div className="info-items">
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
  );
}
