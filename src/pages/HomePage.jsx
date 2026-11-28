import ProductFilter from "../components/ProductFilter";
import ProductList from "../components/ProductList";
import styles from "../pages/HomePage.module.css";

function HomePage({ products, onAddToCart }) {
  return (
    <div className={styles.mainContainer}>
      <ProductFilter />
      <ProductList products={products} onAddToCart={onAddToCart} />
    </div>
  );
}

export default HomePage;
