import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  LockKeyhole,
  Cloud,
  ChevronRight,
} from "lucide-react";
import styles from "./Cart.module.css";

function Cart({
  cartItems,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onDeleteFromCart,
}) {
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className={styles.cartPage}>
      <div className={styles.cartContainer}>
        <div className={styles.pageHeading}>
          <h2>Your cart</h2>
          <span>{totalItems} items</span>
        </div>

        {cartItems.length === 0 ? (
          <div className={styles.emptyCart}>
            <h2>Your cart is empty</h2>
            <p>You haven't added any product to your cart yet!</p>
          </div>
        ) : (
          <div className={styles.cartLayout}>
            <section className={styles.cartItems}>
              {cartItems.map((product) => (
                <div className={styles.cartItem} key={product.id}>
                  <div className={styles.productImage}>
                    <img src={product.thumbnail} alt={product.title} />
                  </div>

                  <div className={styles.productInfo}>
                    <span className={styles.category}>{product.category}</span>

                    <h3>{product.title}</h3>

                    <p>₦{product.price.toLocaleString("en-NG")} each</p>
                  </div>

                  <div className={styles.quantityControl}>
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => onDecreaseQuantity(product.id)}
                    >
                      <Minus size={14} />
                    </button>

                    <span>{product.quantity}</span>

                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => onIncreaseQuantity(product.id)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className={styles.itemPrice}>
                    <strong>
                      ₦
                      {(product.price * product.quantity).toLocaleString(
                        "en-NG",
                      )}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className={styles.removeButton}
                    aria-label="Remove product"
                    onClick={() => onDeleteFromCart(product.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}

              <div className={styles.cartFooter}>
                <Link to="/dashboard" className={styles.continueShopping}>
                  <ChevronRight size={14} className={styles.backArrow} />
                  Continue shopping
                </Link>

                <div className={styles.savedMessage}>
                  <Cloud size={14} />
                  <span>
                    Your cart is saved to your account, so it is still here on
                    any device.
                  </span>
                </div>
              </div>
            </section>

            <aside className={styles.orderSummary}>
              <h3>Order summary</h3>

              <div className={styles.summaryRow}>
                <span>
                  {subTotal.toLocaleString("en-NG")} ({totalItems} items)
                </span>
                <strong>₦{subTotal.toLocaleString("en-NG")}</strong>
              </div>

              <div className={styles.summaryRow}>
                <span>Delivery</span>
                <strong className={styles.freeDelivery}>Free</strong>
              </div>

              <div className={styles.summaryDivider}></div>

              <div className={styles.totalRow}>
                <strong>Total</strong>
                <strong>₦{subTotal.toLocaleString("en-NG")}</strong>
              </div>

              <Link to="/checkout" className={styles.checkoutLink}>
                <button type="button" className={styles.checkoutButton}>
                  Proceed to checkout
                  <ArrowRight size={16} />
                </button>
              </Link>

              <div className={styles.securePayment}>
                <LockKeyhole size={12} />
                <span>Secure payment with Paystack</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
