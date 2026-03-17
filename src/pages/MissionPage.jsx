import PageHero from "../components/common/PageHero";

const missionPillars = [
  {
    title: "Celebrate African Culinary Diversity",
    copy: "Showcase meals and ingredients from West, East, Central, Southern, and North Africa with dignity and modern presentation.",
  },
  {
    title: "Make Healthy Eating Accessible",
    copy: "Bridge food discovery and nutrition expertise so users can make informed meal decisions every day.",
  },
  {
    title: "Empower Culinary Professionals",
    copy: "Create visibility for chefs and food creators while fostering high-quality food ecosystems across the continent.",
  },
];

function MissionPage() {
  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Our Mission"
        title="Elevate African Food Culture Through Technology"
        description="We are on a mission to make premium African dining and nutrition-led living easy, inclusive, and globally visible."
      />

      <section className="info-grid">
        {missionPillars.map((pillar) => (
          <article className="info-card" key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default MissionPage;
