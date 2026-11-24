import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";

function StoreLayout({ handleLogout, firstName }) {
  const location = useLocation();
  const isProductDetails = location.pathname.startsWith("/products/");

  return (
    <div className={isProductDetails ? "product-details-layout" : ""}>
      <Header handleLogout={handleLogout} firstName={firstName} />

      <Outlet />
    </div>
  );
}

export default StoreLayout;
