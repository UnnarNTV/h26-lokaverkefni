import { useThemeContext } from "../hooks/useThemeContext";

export function Contact() {
  const { theme } = useThemeContext();
  return (
    <div className="form-container">
      <div className={`card--normal ${theme}`}>
        <h2>Hafa samband</h2>
        <form action="">
          <div className="form-field">
            <label htmlFor="name">Nafn:</label>
            <input type="text" id="name" required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Tölvupóstur:</label>
            <input type="email" id="email" required />
          </div>
          <div className="form-field">
            <label htmlFor="contact-type">Ástæða:</label>
            <select id="contact-type" required>
              <option value="" selected>
                -Veldu ástæðu-
              </option>
              <option value="general">Almenn fyrirspurn</option>
              <option value="bookings">Bókanir</option>
              <option value="company-service">Fyrirtækjaþjónusta</option>
            </select>
            <div className="form-field">
              <label htmlFor="message">Skilaboð:</label>
              <textarea name="message" id="message" required />
            </div>
            <button className="button--submit" type="submit">
              Senda
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
