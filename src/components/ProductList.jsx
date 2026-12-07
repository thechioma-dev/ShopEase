import styles from "../components/ProductList.module.css";
import ProductCard from "../components/ProductCard";

function ProductList({ products, onAddToCart, onAddToWishlist }) {
  return (
    <div className={styles.productGrid}>
      {products?.map((product) => (
        <ProductCard
          product={product}
          key={product.id}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
        />
      ))}
    </div>
  );
}

export default ProductList;
