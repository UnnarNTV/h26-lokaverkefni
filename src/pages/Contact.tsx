import { useState, type SubmitEvent } from "react";
import { useThemeContext } from "../hooks/useThemeContext";
import { TriangleExclamationPoint } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  type FormData = {
    name: string;
    email: string;
    reason: string;
    message: string;
  };

  type FormErrors = {
    name: null | string;
    email: null | string;
    reason: null | string;
    message: null | string;
  };

  // Form input data state
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    reason: "",
    message: "",
  });

  // Current errors in the form
  const [errors, setErrors] = useState<FormErrors>({
    name: null,
    email: null,
    reason: null,
    message: null,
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

  // Keeps track of the message field input
  function handleMessageChange(input: string) {
    setForm({ ...form, message: input });
  }

  // Checks that the form is correclty filled in and returns any errors within it
  function validateForm(inputForm: FormData) {
    let errors: FormErrors = {
      name: null,
      email: null,
      reason: null,
      message: null,
    };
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
    // Message field validation
    if (inputForm.message.trim().length < 10) {
      errors = {
        ...errors,
        message: "Skilaboð verða að vera a.m.k 10 stafir!",
      };
    }
    return errors;
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const newErrors = validateForm(form);
    setErrors(newErrors);

    // If there are errors we show them and do not clear the form
    if (!Object.values(newErrors).every((error) => !error)) return;

    // Clean up the form and give feedback of success in the form of a toast
    setForm({ name: "", email: "", reason: "", message: "" });
    toast.success("Form sent!");
  }

  const { theme } = useThemeContext();
  return (
    <div className="form-container">
      <div className={`card--normal ${theme}`}>
        <h2>Hafðu samband</h2>
        <form noValidate onSubmit={(e) => handleSubmit(e)}>
          <div className="form-field">
            <label htmlFor="name">Nafn:</label>
            <input
              onChange={(e) => handleNameChange(e.target.value)}
              value={form.name}
              type="text"
              id="name"
              className={`${errors.name && "validation-error"}`}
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
              className={`${errors.email && "validation-error"}`}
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
              className={`${errors.reason && "validation-error"}`}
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
            <textarea
              onChange={(e) => handleMessageChange(e.target.value)}
              value={form.message}
              name="message"
              id="message"
              className={`${errors.message && "validation-error"}`}
              required
            />
            {errors.message && (
              <p className="error-text">
                <TriangleExclamationPoint height={14} />
                {errors.message}
              </p>
            )}
          </div>
          <button className={`button--submit ${theme}`} type="submit">
            Senda
          </button>
        </form>
      </div>
    </div>
  );
}
