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

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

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
        const res = await fetch("https://dummyjson.com/products");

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
  }, []);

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
              element={<HomePage products={products} />}
            />
            <Route
              path="/products/:productId"
              element={<ProductDetails products={products} />}
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
          </Route>
        </Route>

        <Route element={<div>404 Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
