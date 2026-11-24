import styles from "../components/ProductList.module.css";
import ProductCard from "../components/ProductCard";

function ProductList({ products }) {
  return (
    <div className={styles.productGrid}>
      {products?.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
}

export default ProductList;
