import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "./StoreLayout.module.css";

function StoreLayout({ handleLogout, firstName }) {
  const location = useLocation();
  const isProductDetails = location.pathname.startsWith("/products/");
  const isHomePage = location.pathname === "/dashboard";

  return (
    <div
      className={`${styles.storeLayout} ${isProductDetails ? "product-details-layout" : ""}`}
    >
      <Header
        handleLogout={handleLogout}
        firstName={firstName}
        isHomePage={isHomePage}
      />

      <main className={styles.mainContent}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default StoreLayout;
