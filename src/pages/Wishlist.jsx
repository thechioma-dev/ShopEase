import { Heart, ShoppingCart } from "lucide-react";

import styles from "./Wishlist.module.css";
import StarRating from "../components/StarRating";

function Wishlist({
  wishlistItems,
  onAddToCart,
  onRemoveFromWishlist,
  onMoveAllToCart,
}) {
  function handleMoveToCart(item) {
    onAddToCart(item, 1);
    onRemoveFromWishlist(item.id);
  }

  const totalItems = wishlistItems.length;

  return (
    <section className={styles.wishlist}>
      <div className={styles.wishlistHeader}>
        <div>
          <h1>Wishlist</h1>
          <p>{totalItems} saved items · synced to your account</p>
        </div>

        <button className={styles.moveAllBtn} onClick={onMoveAllToCart}>
          <ShoppingCart size={15} />
          Move all to cart
        </button>
      </div>

      <div className={styles.wishlistGrid}>
        {wishlistItems.map((item) => {
          return (
            <div className={styles.productCard} key={item.id}>
              <div className={`${styles.productImage} ${styles[item.bgColor]}`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className={styles.productImage}
                />

                <button
                  className={styles.heartBtn}
                  aria-label="Remove from wishlist"
                >
                  <Heart size={17} fill="currentColor" />
                </button>
              </div>

              <div className={styles.productInfo}>
                <span className={styles.category}>{item.category}</span>

                <h3>{item.title}</h3>

                <div className={styles.rating}>
                  <StarRating
                    maxRating={5}
                    size={17}
                    defaultRating={item.rating}
                    readOnly={true}
                    color="#D97706"
                  />
                </div>

                <p className={styles.price}>
                  ${item.price.toLocaleString("en-US")}
                </p>

                <button
                  className={styles.moveToCartBtn}
                  onClick={() => handleMoveToCart(item)}
                >
                  <ShoppingCart size={14} />
                  Move to cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Wishlist;
