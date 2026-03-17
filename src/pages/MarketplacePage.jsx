import { useState, useMemo } from "react";
import PageHero from "../components/common/PageHero";
import RegionMarketplaceBlock from "../components/common/RegionMarketplaceBlock";
import SectionTitle from "../components/common/SectionTitle";
import EnhancedMarketplaceCard from "../components/common/EnhancedMarketplaceCard";
import { ingredientMarketplace, mealMarketplace } from "../data/marketplaceData";

function MarketplacePage() {
  const [mealSearch, setMealSearch] = useState("");
  const [ingredientSearch, setIngredientSearch] = useState("");
  const [mealPriceFilter, setMealPriceFilter] = useState("all");
  const [ingredientPriceFilter, setIngredientPriceFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("meals");

  // Filter meals
  const filteredMeals = useMemo(() => {
    const allMeals = mealMarketplace.flatMap((region) =>
      region.items.map((item) => ({ ...item, region: region.region }))
    );

    return allMeals.filter((meal) => {
      const matchesSearch =
        meal.name.toLowerCase().includes(mealSearch.toLowerCase()) ||
        meal.description.toLowerCase().includes(mealSearch.toLowerCase());

      let matchesPrice = true;
      if (mealPriceFilter === "budget") matchesPrice = meal.price < 20;
      if (mealPriceFilter === "mid") matchesPrice = meal.price >= 20 && meal.price <= 30;
      if (mealPriceFilter === "premium") matchesPrice = meal.price > 30;

      return matchesSearch && matchesPrice;
    });
  }, [mealSearch, mealPriceFilter]);

  // Filter ingredients
  const filteredIngredients = useMemo(() => {
    const allIngredients = ingredientMarketplace.flatMap((region) =>
      region.items.map((item) => ({ ...item, region: region.region }))
    );

    return allIngredients.filter((ingredient) => {
      const matchesSearch =
        ingredient.name.toLowerCase().includes(ingredientSearch.toLowerCase()) ||
        ingredient.description.toLowerCase().includes(ingredientSearch.toLowerCase());

      let matchesPrice = true;
      if (ingredientPriceFilter === "budget") matchesPrice = ingredient.price < 15;
      if (ingredientPriceFilter === "mid") matchesPrice = ingredient.price >= 15 && ingredient.price <= 20;
      if (ingredientPriceFilter === "premium") matchesPrice = ingredient.price > 20;

      return matchesSearch && matchesPrice;
    });
  }, [ingredientSearch, ingredientPriceFilter]);

  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Marketplace"
        title="Shop Curated African Meals and Ingredients"
        description="Browse region-based collections from West, East, Central, Southern, and North Africa. Add favorites to your cart instantly."
      />

      <div className="marketplace-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === "meals" ? "active" : ""}`}
          onClick={() => setActiveTab("meals")}
        >
          Meals
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === "ingredients" ? "active" : ""}`}
          onClick={() => setActiveTab("ingredients")}
        >
          Ingredients
        </button>
      </div>

      {activeTab === "meals" && (
        <section className="section-block">
          <div className="filter-search-bar">
            <input
              type="text"
              placeholder="Search meals..."
              value={mealSearch}
              onChange={(e) => setMealSearch(e.target.value)}
              aria-label="Search meals"
            />
            <select
              value={mealPriceFilter}
              onChange={(e) => setMealPriceFilter(e.target.value)}
              aria-label="Filter meals by price"
            >
              <option value="all">All Prices</option>
              <option value="budget">Under $20</option>
              <option value="mid">$20 - $30</option>
              <option value="premium">Over $30</option>
            </select>
          </div>

          {filteredMeals.length > 0 ? (
            <>
              <SectionTitle
                eyebrow="Section A"
                title="African Meal Marketplace"
                description={`Found ${filteredMeals.length} meal${filteredMeals.length !== 1 ? "s" : ""}`}
              />
              <div className="card-grid">
                {filteredMeals.map((meal) => (
                  <EnhancedMarketplaceCard key={meal.id} item={meal} marketplaceType="Meal" />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>No meals match your search criteria.</p>
            </div>
          )}
        </section>
      )}

      {activeTab === "ingredients" && (
        <section className="section-block">
          <div className="filter-search-bar">
            <input
              type="text"
              placeholder="Search ingredients..."
              value={ingredientSearch}
              onChange={(e) => setIngredientSearch(e.target.value)}
              aria-label="Search ingredients"
            />
            <select
              value={ingredientPriceFilter}
              onChange={(e) => setIngredientPriceFilter(e.target.value)}
              aria-label="Filter ingredients by price"
            >
              <option value="all">All Prices</option>
              <option value="budget">Under $15</option>
              <option value="mid">$15 - $20</option>
              <option value="premium">Over $20</option>
            </select>
          </div>

          {filteredIngredients.length > 0 ? (
            <>
              <SectionTitle
                eyebrow="Section B"
                title="African Ingredient Marketplace"
                description={`Found ${filteredIngredients.length} ingredient${filteredIngredients.length !== 1 ? "s" : ""}`}
              />
              <div className="card-grid">
                {filteredIngredients.map((ingredient) => (
                  <EnhancedMarketplaceCard
                    key={ingredient.id}
                    item={ingredient}
                    marketplaceType="Ingredient"
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>No ingredients match your search criteria.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default MarketplacePage;
