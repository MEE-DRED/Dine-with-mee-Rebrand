import { useCart } from "../../context/CartContext";

function MarketplaceCard({ item, marketplaceType }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({ ...item, marketplaceType });
  };

  return (
    <article className="marketplace-card">
      <img src={item.image} alt={item.name} loading="lazy" />
      <div className="marketplace-card-body">
        <div className="marketplace-card-head">
          <h3>{item.name}</h3>
          <span>${item.price.toFixed(2)}</span>
        </div>
        <p>{item.description}</p>
        <button type="button" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default MarketplaceCard;
