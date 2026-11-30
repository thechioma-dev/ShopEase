import styles from "./Footer.module.css";

function Footer() {
  return (
    <div className={styles.footerContainer}>
      <div className={styles.footer}>
        <span>&copy; 2026 ShopEase</span>
        <span>Product data: DummyJSON · Payments: Paystack (test mode)</span>
      </div>
    </div>
  );
}

export default Footer;
