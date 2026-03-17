import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import { useToast } from "../context/ToastContext";
import { validateForm } from "../utils/validation";

function LoginPage() {
  const { addToast } = useToast();
  const [formState, setFormState] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationRules = {
      email: { required: true, type: "email", label: "Email" },
      password: { required: true, type: "password", label: "Password" },
    };

    const formErrors = validateForm(formState, validationRules);

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      addToast("Please fix the errors below", "error");
      return;
    }

    addToast("Login UI submitted. Connect backend auth later.", "success");
    setFormState({ email: "", password: "" });
  };

  return (
    <div className="container section-stack auth-page">
      <PageHero
        eyebrow="Welcome Back"
        title="Login to Dine with Mee"
        description="Access your marketplace cart, chef interactions, and nutrition bookings in one dashboard-ready experience."
      />

      <form className="form-card auth-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formState.email}
            onChange={handleChange}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email ? (
            <span className="error-message" id="email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter password"
            value={formState.password}
            onChange={handleChange}
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={errors.password ? "password-error" : undefined}
            required
          />
          {errors.password ? (
            <span className="error-message" id="password-error">
              {errors.password}
            </span>
          ) : null}
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Login
        </button>

        <button type="button" className="btn btn-google full-width">
          Continue with Google
        </button>

        <p className="auth-hint">
          No account yet? <Link to="/signup">Create one here</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
