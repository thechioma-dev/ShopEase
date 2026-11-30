import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Heart,
  House,
  LogOut,
  UserRound,
} from "lucide-react";
import styles from "../components/Header.module.css";

function Header({ handleLogout, firstName, isHomePage }) {
  return (
    <header className={styles.navbar}>
      <div className={styles.desktopHeader}>
        <div className={styles.logo}>
          <img src="/shopease-logo.png" alt="ShopEase logo" />
        </div>

        <form className={styles.searchForm}>
          <Search size={20} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search products, brands and categories"
          />
          <button type="submit">Search</button>
        </form>

        <nav className={styles.nav}>
          <ul>
            <li className={styles.user}>
              <Link to="/dashboard">
                <UserRound size={20} /> Hi, {firstName}
              </Link>
            </li>
            <li>
              <Link to="/wishlist">
                <Heart size={20} />
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart">
                <ShoppingCart size={20} />
                Cart
              </Link>
            </li>
            <li>
              <button type="button" onClick={handleLogout}>
                <LogOut size={20} />
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile Header */}
      <div className={styles.mobileHeader}>
        <div className={styles.mobileTop}>
          <div className={styles.logo}>
            <img src="/shopease-logo.png" alt="ShopEase logo" />
          </div>

          {isHomePage && (
            <Link to="/cart">
              <ShoppingCart size={23} />
            </Link>
          )}
        </div>
      </div>

      {isHomePage && (
        <form className={styles.mobileSearchForm}>
          <Search size={20} className={styles.searchIcon} />

          <input type="text" placeholder="Search products" />
        </form>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className={styles.mobileBottomNav}>
        <Link to="/dashboard">
          <House size={22} />
          <span>Home</span>
        </Link>

        <Link to="/wishlist">
          <Heart size={22} />
          <span>Wishlist</span>
        </Link>

        <Link to="/cart">
          <ShoppingCart size={22} />
          <span>Cart</span>
        </Link>

        <button type="button">
          <UserRound size={22} />
          <span>Account</span>
        </button>
      </nav>
    </header>
  );
}

export default Header;
