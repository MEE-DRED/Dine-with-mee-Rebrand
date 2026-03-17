import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

function EnhancedMarketplaceCard({ item, marketplaceType }) {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAdd = () => {
    addToCart({ ...item, marketplaceType });
    addToast(`Added "${item.name}" to cart`, "success");
  };

  return (
    <article className="marketplace-card enhanced">
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
        <FavoriteButton item={item} />
      </div>
      <div className="marketplace-card-body">
        <div className="marketplace-card-head">
          <h3>{item.name}</h3>
          <span>${item.price.toFixed(2)}</span>
        </div>
        <p>{item.description}</p>
        <div className="card-actions">
          <button type="button" onClick={handleAdd} className="btn-small">
            Add to Cart
          </button>
          <Link to={`/product/${item.id}`} className="btn-small-ghost">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EnhancedMarketplaceCard;
