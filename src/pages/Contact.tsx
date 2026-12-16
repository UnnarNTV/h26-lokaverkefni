import { useState, type SubmitEvent } from "react";
import { useThemeContext } from "../hooks/useThemeContext";
import { TriangleExclamationPoint } from "lucide-react";

export function Contact() {
  type FormData = {
    name: string;
    email: string;
    reason: string;
  };

  type FormErrors = {
    name: null | string;
    email: null | string;
    reason: null | string;
  };

  // Form input data state
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    reason: "",
  });

  // Current errors in the form
  const [errors, setErrors] = useState<FormErrors>({
    name: null,
    email: null,
    reason: null,
  });

  // Keeps track of the name field input
  function handleNameChange(input: string) {
    setForm({ ...form, name: input });
  }

  // Keeps track of the email field input
  function handleEmailChange(input: string) {
    setForm({ ...form, email: input });
  }

  // Keeps track of the contact reason field input
  function handleReasonChange(input: string) {
    setForm({ ...form, reason: input });
  }

  // Checks that the form is correclty filled in and returns any errors within it
  function validateForm(inputForm: FormData) {
    let errors: FormErrors = { name: null, email: null, reason: null };
    // Name field validation
    if (inputForm.name.length === 0) {
      errors = { ...errors, name: "Verður að fylla út nafn!" };
    }
    // Email field validation
    if (inputForm.email.length === 0) {
      errors = { ...errors, email: "Verður að fylla út tölvupóst!" };
    } else if (!inputForm.email.includes("@")) {
      errors = { ...errors, email: "Verður að vera gilt tölvupóstfang!" };
    }
    // Reason for contact field validation
    if (inputForm.reason.length === 0) {
      errors = { ...errors, reason: "Verður að velja ástæðu úr lista!" };
    }
    return errors;
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const newErrors = validateForm(form);
    setErrors(newErrors);

    // If there are errors we show them and do not clear the form
    if (!Object.values(newErrors).every((error) => !error)) return;

    setForm({ name: "", email: "", reason: "" });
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
            {errors.name && (
              <p className="error-text">
                <TriangleExclamationPoint height={14} />
                {errors.name}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="email">Tölvupóstur:</label>
            <input
              onChange={(e) => handleEmailChange(e.target.value)}
              value={form.email}
              type="email"
              id="email"
              required
            />
            {errors.email && (
              <p className="error-text">
                <TriangleExclamationPoint height={14} />
                {errors.email}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="contact-type">Ástæða:</label>
            <select
              onChange={(e) => handleReasonChange(e.target.value)}
              id="contact-type"
              required
              defaultValue=""
              value={form.reason}
            >
              <option value="">-Veldu ástæðu-</option>
              <option value="general">Almenn fyrirspurn</option>
              <option value="bookings">Bókanir</option>
              <option value="company-service">Fyrirtækjaþjónusta</option>
            </select>
            {errors.reason && (
              <p className="error-text">
                <TriangleExclamationPoint height={14} />
                {errors.reason}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="message">Skilaboð:</label>
            <textarea name="message" id="message" required />
          </div>
          <button className={`button--submit ${theme}`} type="submit">
            Senda
          </button>
        </form>
      </div>
    </div>
  );
}
