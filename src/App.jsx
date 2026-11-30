import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase/firebase";
import ProtectedRoute from "./components/ProtectedRoute";

import StoreLayout from "./layouts/StoreLayout";
import HomePage from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import CheckoutPage from "./pages/CheckoutPage";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFeature, setSelectedFeature] = useState("Featured");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const baseUrl =
          selectedCategory === "all"
            ? "https://dummyjson.com/products"
            : `https://dummyjson.com/products/category/${selectedCategory}`;

        const url =
          selectedFeature === "featured"
            ? baseUrl
            : `${baseUrl}?sortBy=${
                selectedFeature === "rating" ? "rating" : "price"
              }&order=${selectedFeature === "price-low" ? "asc" : "desc"}`;
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, [selectedCategory, selectedFeature]);

  if (loading) {
    return <p>Loading...</p>;
  }

  const firstName = user?.displayName?.split(" ")[1];

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.log("Error logging out user:", error);
    }
  }

  function handleAddToCart(product, quantity) {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems((items) =>
        items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        ),
      );
    } else {
      setCartItems((items) => [...items, { ...product, quantity }]);
    }
  }

  function handleAddToWishlist(product) {
    const existingItem = wishlistItems.find((item) => item.id === product.id);

    if (existingItem) return;

    setWishlistItems((items) => [...items, product]);
  }

  function handleRemoveFromWishlist(id) {
    setWishlistItems((items) => items.filter((item) => item.id !== id));
  }

  function handleDeleteFromCart(id) {
    setCartItems((items) => items.filter((item) => item.id !== id));
  }

  function handleMoveAllToCart() {
    wishlistItems.forEach((item) => handleAddToCart(item, 1));

    setWishlistItems([]);
  }

  function handleIncreaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function handleDecreaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item,
      ),
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignInPage />} />

        <Route element={<ProtectedRoute user={user} loading={loading} />}>
          <Route
            element={
              <StoreLayout handleLogout={handleLogout} firstName={firstName} />
            }
          >
            <Route
              path="/dashboard"
              element={
                <HomePage
                  products={products}
                  error={error}
                  isLoading={isLoading}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedFeature={selectedFeature}
                  onFeatureChange={setSelectedFeature}
                />
              }
            />
            <Route
              path="/products/:productId"
              element={
                <ProductDetails
                  products={products}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  onIncreaseQuantity={handleIncreaseQuantity}
                  onDecreaseQuantity={handleDecreaseQuantity}
                  onDeleteFromCart={handleDeleteFromCart}
                />
              }
            />
            <Route
              path="/wishlist"
              element={
                <Wishlist
                  wishlistItems={wishlistItems}
                  onAddToCart={handleAddToCart}
                  onRemoveFromWishlist={handleRemoveFromWishlist}
                  onMoveAllToCart={handleMoveAllToCart}
                />
              }
            />

            <Route path="/checkout" element={<CheckoutPage />} />
          </Route>
        </Route>

        <Route element={<div>404 Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
