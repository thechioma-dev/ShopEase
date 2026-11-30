import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function StoreLayout({ handleLogout, firstName }) {
  const location = useLocation();
  const isProductDetails = location.pathname.startsWith("/products/");
  const isHomePage = location.pathname === "/dashboard";

  return (
    <div className={isProductDetails ? "product-details-layout" : ""}>
      <Header
        handleLogout={handleLogout}
        firstName={firstName}
        isHomePage={isHomePage}
      />

      <Outlet />

      <Footer />
    </div>
  );
}

export default StoreLayout;
