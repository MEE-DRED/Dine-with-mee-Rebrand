import PageHero from "../components/common/PageHero";

const futureGoals = [
  "A connected African food marketplace where quality and authenticity are easy to access.",
  "A chef-led community model that drives local innovation and job creation.",
  "A wellness-first ecosystem where culturally relevant nutrition advice improves long-term health outcomes.",
];

function VisionPage() {
  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Our Vision"
        title="The Most Trusted African Food and Wellness Platform"
        description="We envision Dine with Mee as the digital home for premium African meals, ingredient commerce, chef talent, and preventive health services."
      />

      <section className="vision-strip">
        {futureGoals.map((goal) => (
          <article key={goal}>
            <p>{goal}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default VisionPage;
