import { useParams, Link } from "react-router-dom";
import FavoriteButton from "../components/common/FavoriteButton";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { ingredientMarketplace, mealMarketplace } from "../data/marketplaceData";
import { featuredMeals } from "../data/featuredMeals";

function ProductDetailPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  // Search across all marketplace data
  let product = null;
  let marketplaceType = null;

  // Check featured meals
  product = featuredMeals.find((m) => m.id === productId);
  if (product) marketplaceType = "Featured Meal";

  // Check meal marketplace
  if (!product) {
    mealMarketplace.forEach((region) => {
      const found = region.items.find((m) => m.id === productId);
      if (found) {
        product = { ...found, region: region.region };
        marketplaceType = "Meal";
      }
    });
  }

  // Check ingredient marketplace
  if (!product) {
    ingredientMarketplace.forEach((region) => {
      const found = region.items.find((i) => i.id === productId);
      if (found) {
        product = { ...found, region: region.region };
        marketplaceType = "Ingredient";
      }
    });
  }

  if (!product) {
    return (
      <div className="container not-found">
        <h1>Product Not Found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/marketplace" className="btn btn-primary">
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart({ ...product, marketplaceType });
    addToast(`Added to cart: ${product.name}`, "success");
  };

  return (
    <div className="container product-detail-page">
      <Link to="/marketplace" className="back-link">
        ← Back to Marketplace
      </Link>

      <section className="product-detail-layout">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        </div>

        <div className="product-info-section">
          <p className="product-type">{marketplaceType}</p>
          {product.region ? <p className="product-region">{product.region}</p> : null}
          <h1>{product.name}</h1>
          <p className="product-price">${product.price.toFixed(2)}</p>

          <p className="product-description">{product.description}</p>

          <div className="product-details">
            <div className="detail-item">
              <span>Category</span>
              <strong>{marketplaceType}</strong>
            </div>
            {product.region ? (
              <div className="detail-item">
                <span>Region</span>
                <strong>{product.region}</strong>
              </div>
            ) : null}
          </div>

          <div className="product-actions">
            <button type="button" onClick={handleAdd} className="btn btn-primary">
              Add to Cart
            </button>
            <FavoriteButton item={product} />
          </div>

          <div className="product-guarantee">
            <p>✓ Premium quality sourced directly from regional experts</p>
            <p>✓ Authentic preparation methods honored</p>
            <p>✓ Delivered fresh to your door</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetailPage;
