import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import { useToast } from "../context/ToastContext";
import { validateForm } from "../utils/validation";

function SignupPage() {
  const { addToast } = useToast();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    userType: "Customer",
  });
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
      name: { required: true, minLength: 2, label: "Name" },
      email: { required: true, type: "email", label: "Email" },
      password: { required: true, type: "password", label: "Password" },
      userType: { required: true, label: "User Type" },
    };

    const formErrors = validateForm(formState, validationRules);

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      addToast("Please fix the errors below", "error");
      return;
    }

    addToast(
      `Welcome, ${formState.name}! Signup UI submitted. Connect backend registration later.`,
      "success"
    );
    setFormState({ name: "", email: "", password: "", userType: "Customer" });
  };

  return (
    <div className="container section-stack auth-page">
      <PageHero
        eyebrow="Get Started"
        title="Create Your Dine with Mee Account"
        description="Join as a customer, chef, or nutritionist and become part of a modern African food and wellness ecosystem."
      />

      <form className="form-card auth-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formState.name}
            onChange={handleChange}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
          {errors.name ? (
            <span className="error-message" id="name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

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
            placeholder="Create password"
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

        <div className="form-group">
          <label htmlFor="userType">User Type</label>
          <select
            id="userType"
            name="userType"
            value={formState.userType}
            onChange={handleChange}
            aria-invalid={errors.userType ? "true" : "false"}
            aria-describedby={errors.userType ? "userType-error" : undefined}
            required
          >
            <option value="Customer">Customer</option>
            <option value="Chef">Chef</option>
            <option value="Nutritionist">Nutritionist</option>
          </select>
          {errors.userType ? (
            <span className="error-message" id="userType-error">
              {errors.userType}
            </span>
          ) : null}
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Create Account
        </button>

        <button type="button" className="btn btn-google full-width">
          Continue with Google
        </button>

        <p className="auth-hint">
          Already have an account? <Link to="/login">Login instead</Link>
        </p>
      </form>
    </div>
  );
}

export default SignupPage;
