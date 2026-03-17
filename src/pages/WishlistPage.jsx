import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import EnhancedMarketplaceCard from "../components/common/EnhancedMarketplaceCard";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";

function WishlistPage() {
  const { favorites, clearFavorites } = useFavorites();
  const { addToast } = useToast();

  const handleClearAll = () => {
    clearFavorites();
    addToast("Wishlist cleared", "info");
  };

  if (favorites.length === 0) {
    return (
      <div className="container section-stack">
        <PageHero
          eyebrow="Your Wishlist"
          title="No Favorites Yet"
          description="Heart items as you browse to save them for later."
        />
        <div className="empty-state">
          <Link to="/marketplace" className="btn btn-primary">
            Browse Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Your Wishlist"
        title={`${favorites.length} Item${favorites.length !== 1 ? "s" : ""} Saved`}
        description="Your favorite meals and ingredients all in one place."
      />

      <div className="wishlist-actions">
        <button type="button" className="btn btn-ghost" onClick={handleClearAll}>
          Clear Wishlist
        </button>
      </div>

      <div className="card-grid">
        {favorites.map((item) => (
          <EnhancedMarketplaceCard
            key={item.id}
            item={item}
            marketplaceType={item.marketplaceType}
          />
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;
