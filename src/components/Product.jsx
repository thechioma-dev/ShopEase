import { useParams } from "react-router-dom";
import styles from "./Product.module.css";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import StarRating from "./StarRating";

function Product({ products, onAddToCart, onAddToWishlist }) {
  const [count, setCount] = useState(1);
  const { productId } = useParams();

  function increaseCount() {
    setCount((c) => c + 1);
  }

  function decreaseCount() {
    setCount((c) => Math.max(1, c - 1));
  }

  const product = products.find((item) => item.id === Number(productId));

  return (
    <div className={styles.productContainer}>
      <div className={styles.imageContainer}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.productImage}
        />
      </div>
      <div className={styles.productInfo}>
        <span className={styles.category}>
          {product.brand} · {product.category}
        </span>

        <h1 className={styles.productName}>{product.title}</h1>

        <div className={styles.rating}>
          {/* <Star size={16} fill="currentColor" /> */}
          <StarRating
            maxRating={5}
            size={17}
            defaultRating={product.rating}
            readOnly={true}
            color="#D97706"
          />
          {/* <span>{product.rating}</span>
          <span className={styles.reviews}>({product.rating} reviews)</span> */}
        </div>

        <div className={styles.cardFooter}>
          <span className={styles.price}>
            ₦{product.price.toLocaleString("en-NG")}
          </span>
          <span className={styles.status}>{product.availabilityStatus}</span>
        </div>

        <div className={styles.description}>
          <p>{product.description}</p>
        </div>

        <hr className={styles.divider} />

        <div className={styles.quantityAndActions}>
          <div className={styles.quantity}>
            <h3>Quantity</h3>
            <div className={styles.quantityControl}>
              <button onClick={decreaseCount}>−</button>
              <span>{count}</span>
              <button onClick={increaseCount}>+</button>
            </div>
          </div>

          <div className={styles.actionBtn}>
            <button
              className={styles.addToCartButton}
              onClick={() => onAddToCart(product, count)}
            >
              <ShoppingCart size={17} />
              Add to cart
            </button>
            <button
              className={styles.saveToWishListButton}
              onClick={() => onAddToWishlist(product)}
            >
              <Heart size={17} />
              Save to wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
