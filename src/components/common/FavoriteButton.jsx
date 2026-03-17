import { useFavorites } from "../../context/FavoritesContext";
import { useToast } from "../../context/ToastContext";
import { useCart } from "../../context/CartContext";

function FavoriteButton({ item }) {
  const { isFavorited, addFavorite, removeFavorite } = useFavorites();
  const { addToast } = useToast();
  const favorited = isFavorited(item.id);

  const handleToggle = () => {
    if (favorited) {
      removeFavorite(item.id);
      addToast("Removed from favorites", "info");
    } else {
      addFavorite(item);
      addToast("Added to favorites ♥", "success");
    }
  };

  return (
    <button
      type="button"
      className={`favorite-btn ${favorited ? "favorited" : ""}`}
      onClick={handleToggle}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      title={favorited ? "Remove from favorites" : "Add to favorites"}
    >
      ♡
    </button>
  );
}

export default FavoriteButton;
