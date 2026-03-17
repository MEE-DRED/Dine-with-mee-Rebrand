import { Link } from "react-router-dom";
import FeatureCard from "../components/common/FeatureCard";
import MarketplaceCard from "../components/common/MarketplaceCard";
import SectionTitle from "../components/common/SectionTitle";
import TestimonialCard from "../components/common/TestimonialCard";
import { featuredMeals } from "../data/featuredMeals";
import { testimonials } from "../data/testimonials";

const platformFeatures = [
  {
    icon: "FOOD",
    title: "Authentic African Cuisine",
    copy: "Discover curated meals from five African regions, made by chefs who understand the culture and flavor depth.",
  },
  {
    icon: "HEALTH",
    title: "Nutrition Built In",
    copy: "Book wellness consultations and receive guidance that respects African ingredients, food traditions, and lifestyle goals.",
  },
  {
    icon: "MARKET",
    title: "Premium Ingredients",
    copy: "Shop trusted pantry essentials, spices, and grains to recreate regional favorites confidently at home.",
  },
];

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow">Taste. Culture. Wellness.</p>
          <h1>Premium African Dining for Modern Living</h1>
          <p>
            Dine with Mee connects you to curated African meals, chef talent,
            and health-conscious nutrition support, all in one seamless platform.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/marketplace">
              Explore Marketplace
            </Link>
            <Link className="btn btn-ghost" to="/telenutrition">
              Book Nutrition Session
            </Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle
          eyebrow="Featured Meals"
          title="Most Loved This Week"
          description="A rotating selection of customer favorites inspired by rich African culinary traditions."
        />
        <div className="card-grid">
          {featuredMeals.map((meal) => (
            <MarketplaceCard
              key={meal.id}
              item={meal}
              marketplaceType="Featured Meal"
            />
          ))}
        </div>
      </section>

      <section className="section container split-layout">
        <div className="split-copy">
          <p className="eyebrow">Why Dine with Mee</p>
          <h2>Where African Food Meets Preventive Health</h2>
          <p>
            Our platform was designed for people who want delicious meals and
            intentional wellness. From handcrafted dishes to nutrition-focused
            consultations, we make healthy African dining practical and premium.
          </p>
          <p>
            Whether you are a busy professional, a family building healthier
            habits, or a chef serving your community, Dine with Mee gives you
            tools to eat better without losing cultural identity.
          </p>
        </div>

        <div className="feature-grid">
          {platformFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              copy={feature.copy}
            />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionTitle
          eyebrow="What Our Community Says"
          title="Love from African Food Enthusiasts"
          description="Hear from customers experiencing the Dine with Mee difference."
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
