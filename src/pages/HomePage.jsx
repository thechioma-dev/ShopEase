import Loader from "../components/Loader";
import ProductFilter from "../components/ProductFilter";
import ProductList from "../components/ProductList";
import styles from "../pages/HomePage.module.css";

function HomePage({
  isLoading,
  products,
  onAddToCart,
  onAddToWishlist,
  selectedCategory,
  onCategoryChange,
  selectedFeature,
  onFeatureChange,
}) {
  return (
    <div className={styles.mainContainer}>
      <ProductFilter
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedFeature={selectedFeature}
        onFeatureChange={onFeatureChange}
      />
      {isLoading ? (
        <Loader message="Loading product..." />
      ) : (
        <ProductList
          products={products}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
        />
      )}
    </div>
  );
}

export default HomePage;
