import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./firebase/firebase";
import ProtectedRoute from "./components/ProtectedRoute";

import StoreLayout from "./layouts/StoreLayout";
import HomePage from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import CheckoutPage from "./pages/CheckoutPage";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import Toast from "./components/Toast";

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
  const [toastMessage, setToastMessage] = useState("");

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

  useEffect(() => {
    if (loading) return;
    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "users", user.uid, "cart"),
      (snapshot) => {
        const documents = snapshot.docs.map((document) => {
          return {
            id: document.id,
            ...document.data(),
          };
        });

        setCartItems(documents);
      },
    );

    return unsubscribe;
  }, [user, loading]);

  useEffect(() => {
    if (loading) return;
    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "users", user.uid, "wishlist"),
      (snapshot) => {
        const documents = snapshot.docs.map((document) => {
          return {
            id: document.id,
            ...document.data(),
          };
        });

        setWishlistItems(documents);
      },
    );

    return unsubscribe;
  }, [user, loading]);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage("");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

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

  async function handleAddToCart(product, quantity) {
    const existingItem = cartItems.find((item) => item.id === product.id);

    const updatedQuantity = existingItem
      ? existingItem.quantity + quantity
      : quantity;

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

    await saveCartItems(product, updatedQuantity);

    setToastMessage("Product added to cart!");
  }

  async function saveCartItems(product, quantity) {
    try {
      if (!user) return;

      await setDoc(
        doc(db, "users", user.uid, "cart", String(product.id)),
        {
          title: product.title,
          id: product.id,
          price: product.price,
          thumbnail: product.thumbnail,
          category: product.category,
          quantity: quantity,
        },
        { merge: true },
      );

      console.log("cart items saved successfully");
    } catch (error) {
      console.log(error);
    }
  }

  async function saveWishlistItems(product) {
    try {
      if (!user) return;

      await setDoc(doc(db, "users", user.uid, "wishlist", String(product.id)), {
        title: product.title,
        id: product.id,
        price: product.price,
        thumbnail: product.thumbnail,
        category: product.category,
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleAddToWishlist(product) {
    const existingItem = wishlistItems.find((item) => item.id === product.id);

    if (existingItem) return;

    setWishlistItems((items) => [...items, product]);

    await saveWishlistItems(product);
  }

  // function handleRemoveFromWishlist(id) {
  //   setWishlistItems((items) => items.filter((item) => item.id !== id));
  // }

  async function handleRemoveFromWishlist(id) {
    try {
      await deleteDoc(doc(db, "users", user.uid, "wishlist", String(id)));
    } catch (error) {
      console.error(error);
    }
  }

  // function handleDeleteFromCart(id) {
  //   setCartItems((items) => items.filter((item) => item.id !== id));
  // }

  async function handleDeleteFromCart(id) {
    try {
      await deleteDoc(doc(db, "users", user.uid, "cart", String(id)));
    } catch (error) {
      console.log("Error deleting cart item:", error);
    }
  }

  // function handleMoveAllToCart() {
  //   wishlistItems.forEach((item) => handleAddToCart(item, 1));

  //   setWishlistItems([]);
  // }

  async function handleMoveAllToCart() {
    try {
      for (const item of wishlistItems) {
        await handleAddToCart(item, 1);
        await handleRemoveFromWishlist(item.id);
      }
    } catch (error) {
      console.error("Error moving all items to cart:", error);
    }
  }

  //   function handleIncreaseQuantity(id) {
  //   setCartItems((items) =>
  //     items.map((item) =>
  //       item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
  //     ),
  //   );
  // }

  async function handleIncreaseQuantity(id) {
    const item = cartItems.find((item) => item.id === id);

    if (!item) return;

    try {
      await updateDoc(doc(db, "users", user.uid, "cart", String(id)), {
        quantity: item.quantity + 1,
      });
    } catch (error) {
      console.log("Error increasing quantity:", error);
    }
  }

  //   function handleDecreaseQuantity(id) {
  //   setCartItems((items) =>
  //     items.map((item) =>
  //       item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
  //     ),
  //   );
  // }

  async function handleDecreaseQuantity(id) {
    const item = cartItems.find((item) => item.id === id);

    if (!item || item.quantity <= 1) return;

    try {
      await updateDoc(doc(db, "users", user.uid, "cart", String(id)), {
        quantity: item.quantity - 1,
      });
    } catch (error) {
      console.log("Error decreasing quantity:", error);
    }
  }

  async function handleClearCart() {
    const user = auth.currentUser;

    if (!user) return;

    const cartRef = collection(db, "users", user.uid, "cart");

    const cartSnapshot = await getDocs(cartRef);

    const deletePromises = cartSnapshot.docs.map((cartItem) =>
      deleteDoc(cartItem.ref),
    );

    await Promise.all(deletePromises);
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

            <Route
              path="/checkout"
              element={
                <CheckoutPage
                  cartItems={cartItems}
                  onClearCart={handleClearCart}
                />
              }
            />

            <Route
              path="/payment-success/:reference"
              element={<PaymentSuccessPage />}
            />
          </Route>
        </Route>

        <Route element={<div>404 Not Found</div>} />
      </Routes>

      {toastMessage && <Toast message={toastMessage} />}
    </BrowserRouter>
  );
}

export default App;
