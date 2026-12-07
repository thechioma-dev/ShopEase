import { Heart, ShoppingCart } from "lucide-react";
import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";
import StarRating from "./StarRating";

function ProductCard({ product, onAddToCart, onAddToWishlist }) {
  const quantity = 1;
  const {
    id,
    title: name,
    category,
    price,
    rating,
    availabilityStatus,
    thumbnail: image,
  } = product;
  const inStock = availabilityStatus !== "Out of Stock";

  function handleAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    onAddToWishlist(product);
  }

  return (
    <div className={styles.productCard}>
      <Link to={`/products/${id}`} className={styles.productLink}>
        <div className={styles.imageContainer}>
          <img src={image} alt={name} className={styles.productImage} />

          <button
            className={styles.wishlistButton}
            aria-label="Add to wishlist"
            onClick={handleAdd}
          >
            <Heart size={20} />
          </button>
        </div>

        <div className={styles.productInfo}>
          <span className={styles.category}>{category}</span>

          <h3 className={styles.productName}>{name}</h3>

          <div className={styles.rating}>
            <StarRating
              maxRating={5}
              size={17}
              defaultRating={rating}
              readOnly={true}
              color="#D97706"
            />
            {/* <span>{rating}</span>
            <span className={styles.reviews}>({rating} reviews)</span> */}
          </div>

          <div className={styles.cardFooter}>
            <span className={styles.price}>
              ₦{price.toLocaleString("en-NG")}
            </span>
          </div>
        </div>
      </Link>
      <button
        className={styles.addToCartButton}
        disabled={!inStock}
        onClick={() => onAddToCart(product, quantity)}
      >
        <ShoppingCart size={17} />
        {inStock ? "Add to cart" : "Out of stock"}
      </button>
    </div>
  );
}

export default ProductCard;
