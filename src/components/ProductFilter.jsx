import styles from "../components/ProductFilter.module.css";

function ProductFilter({
  selectedCategory,
  onCategoryChange,
  selectedFeature,
  onFeatureChange,
}) {
  return (
    <div className={styles.productFilter}>
      <h2>All products</h2>

      <div className={styles.filterControls}>
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All categories</option>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Laptops</option>
          <option value="fragrances">Fragrances</option>
          <option value="beauty">Beauty</option>
          <option value="furniture">Furniture</option>
          <option value="shoes">Men's shoes</option>
          <option value="watches">Men's watches</option>
          <option value="accessories">Mobile accessories</option>
        </select>

        <select
          aria-label="Sort products"
          value={selectedFeature}
          onChange={(e) => onFeatureChange(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default ProductFilter;
