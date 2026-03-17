import PageHero from "../components/common/PageHero";

function AboutPage() {
  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="About Us"
        title="Built for Africa's Next Food and Wellness Generation"
        description="Dine with Mee is a frontend experience concept that blends culinary heritage, modern convenience, and preventive health in a single digital product."
      />

      <section className="info-panel">
        <h2>Our Story</h2>
        <p>
          We believe African cuisine deserves premium digital experiences. Dine
          with Mee was envisioned as a modern product where users can discover
          regional meals, source trusted ingredients, connect with talented
          chefs, and plan healthier routines through telenutrition.
        </p>
        <p>
          Every interaction on the platform celebrates culture while embracing
          future-focused design, making African food ecosystems more accessible,
          visible, and sustainable.
        </p>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <h3>What We Offer</h3>
          <p>
            Curated meal and ingredient marketplaces, chef discovery, and
            health-centered consultation booking powered entirely by clean,
            modular frontend architecture.
          </p>
        </article>
        <article className="info-card">
          <h3>Who We Serve</h3>
          <p>
            Food lovers, home cooks, culinary entrepreneurs, and wellness-driven
            families seeking authentic African options in one refined platform.
          </p>
        </article>
      </section>
    </div>
  );
}

export default AboutPage;
