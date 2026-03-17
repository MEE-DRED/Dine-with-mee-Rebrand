import { useState } from "react";
import PageHero from "../components/common/PageHero";

const initialFormState = {
  name: "",
  date: "",
  time: "",
};

function TelenutritionPage() {
  const [formState, setFormState] = useState(initialFormState);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(
      `Consultation requested for ${formState.name} on ${formState.date} at ${formState.time}.`
    );
    setFormState(initialFormState);
  };

  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Telenutrition"
        title="Book a Personalized Nutrition Consultation"
        description="Get practical guidance from nutrition professionals who understand African foods, ingredients, and balanced lifestyle planning."
      />

      <section className="form-layout">
        <div className="info-card">
          <h3>What You Get</h3>
          <p>
            1-on-1 virtual consultation, meal planning guidance, and practical
            recommendations built around your routine and cultural preferences.
          </p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formState.date}
            onChange={handleChange}
            required
          />

          <label htmlFor="time">Time</label>
          <input
            id="time"
            name="time"
            type="time"
            value={formState.time}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary full-width">
            Book Consultation
          </button>

          {message ? <p className="form-message">{message}</p> : null}
        </form>
      </section>
    </div>
  );
}

export default TelenutritionPage;
