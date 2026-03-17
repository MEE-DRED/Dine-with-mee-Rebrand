import ChefProfileCard from "../components/common/ChefProfileCard";
import PageHero from "../components/common/PageHero";
import { chefsData } from "../data/chefsData";

function ChefNetworkPage() {
  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Chef Network"
        title="Meet Africa's Culinary Creators"
        description="Discover chefs across the continent, explore their signature meals, and connect with culinary professionals shaping modern African cuisine."
      />

      <section className="chef-grid">
        {chefsData.map((chef) => (
          <ChefProfileCard key={chef.id} chef={chef} />
        ))}
      </section>
    </div>
  );
}

export default ChefNetworkPage;
