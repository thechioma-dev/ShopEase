import { Link } from "react-router-dom";
import Product from "../components/Product";
import styles from "./ProductDetails.module.css";
import { ChevronLeft, Heart, ShoppingCart } from "lucide-react";

function ProductDetails({ products, onAddToCart, onAddToWishlist }) {
  return (
    <div className={styles.productContainer}>
      <div className={styles.mobileProductNav}>
        <Link to="/dashboard" className={styles.mobileBackToProductLink}>
          <button className={styles.backToProduct}>
            <ChevronLeft /> <span>Back to products</span>
          </button>
        </Link>

        <div className={styles.navActions}>
          <Link to="/wishlist">
            <Heart size={22} />
          </Link>

          <Link to="/cart">
            <ShoppingCart size={22} />
          </Link>
        </div>
      </div>

      <Link to="/dashboard" className={styles.backToProductLink}>
        <button className={styles.backToProduct}>
          <ChevronLeft /> <span>Back to products</span>
        </button>
      </Link>

      <Product
        products={products}
        onAddToCart={onAddToCart}
        onAddToWishlist={onAddToWishlist}
      />
    </div>
  );
}

export default ProductDetails;
