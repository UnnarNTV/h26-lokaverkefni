import { useState } from "react";
import { useThemeContext } from "../hooks/useThemeContext";

export function Contact() {
  type FormData = {
    name: string;
  };

  // Form input data state
  const [form, setForm] = useState<FormData>({ name: "" });

  // Current errors in the form
  const [errors, setErrors] = useState({});

  // Keeps track of the name field input
  function handleNameChange(input: string) {
    setForm({ ...form, name: input });
  }

  // Checks that the form is correclty filled in and returns any errors within it
  function validateForm(inputForm: FormData) {
    let errors = {};
    if (inputForm.name.length === 0) {
      errors = { ...errors, name: "Verður að fylla út nafn!" };
    }

    return errors;
  }

  function handleSubmit(e: Event) {
    e.preventDefault();
    const newErrors = validateForm(form);
    setErrors(newErrors);

    // If there are errors we show them and do not clear the form
    if (Object.keys(newErrors).length > 0) return;

    setForm({ name: "" });
  }

  const { theme } = useThemeContext();
  return (
    <div className="form-container">
      <div className={`card--normal ${theme}`}>
        <h2>Hafa samband</h2>
        <form noValidate onSubmit={(e) => handleSubmit(e)}>
          <div className="form-field">
            <label htmlFor="name">Nafn:</label>
            <input
              onChange={(e) => handleNameChange(e.target.value)}
              value={form.name}
              type="text"
              id="name"
              required
            />
            {errors.name && <p>{errors.name}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="email">Tölvupóstur:</label>
            <input type="email" id="email" required />
          </div>
          <div className="form-field">
            <label htmlFor="contact-type">Ástæða:</label>
            <select id="contact-type" required defaultValue="none">
              <option value="none">-Veldu ástæðu-</option>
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
