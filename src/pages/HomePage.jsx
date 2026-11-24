import ProductFilter from "../components/ProductFilter";
import ProductList from "../components/ProductList";
import styles from "../pages/HomePage.module.css";

function HomePage({ products }) {
  return (
    <div className={styles.mainContainer}>
      <ProductFilter />
      <ProductList products={products} />
    </div>
  );
}

export default HomePage;
