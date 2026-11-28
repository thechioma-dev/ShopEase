import { Link } from "react-router-dom";
import { LockKeyhole, ChevronLeft } from "lucide-react";
import styles from "./CheckoutPage.module.css";

function Checkout() {
  const states = [
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nasarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara",
  ];

  //dummy data just to build the static UI
  const orderItems = [
    {
      id: 1,
      name: "iPhone 13 Pro",
      price: 1099.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150",
    },
    {
      id: 2,
      name: "Calvin Klein CK One",
      price: 49.99,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=150",
    },
    {
      id: 3,
      name: "Nike Air Jordan 1 Red And Black",
      price: 149.99,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150",
    },
  ];

  const subtotal = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = orderItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className={styles.checkout}>
      <Link to="/cart" className={styles.backLink}>
        <ChevronLeft size={17} />
        Back to cart
      </Link>

      <h1>Checkout</h1>

      <div className={styles.checkoutLayout}>
        <section className={styles.customerDetails}>
          <h2>Customer details</h2>
          <p className={styles.description}>
            We will send your receipt to this email.
          </p>

          <form className={styles.checkoutForm}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="fullName">Full name</label>
                <input type="text" id="fullName" placeholder="Your Name" />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="ada.okafor@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone number</label>
                <input type="tel" id="phone" placeholder="0803 123 4567" />
              </div>
            </div>

            <div className={styles.formGroupCity}>
              <label htmlFor="city">City</label>
              <input type="text" id="city" />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="address">Delivery address</label>
              <input type="text" id="address" />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="state">State</label>

              <select id="state" defaultValue="Lagos">
                <option value="" disabled>
                  Select your state
                </option>

                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </form>
        </section>

        {/* Order Summary */}
        <aside className={styles.orderSummary}>
          <div className={styles.summaryHeader}>
            <h2>Order summary</h2>
            <span className={styles.testBadge}>TEST MODE</span>
          </div>

          <div className={styles.orderItems}>
            {orderItems.map((item) => (
              <div key={item.id} className={styles.orderItem}>
                <div className={styles.productImage}>
                  <img src={item.image} alt={item.name} />

                  <span className={styles.quantity}>{item.quantity}</span>
                </div>

                <p className={styles.productName}>{item.name}</p>

                <span className={styles.productPrice}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.priceDetails}>
            <div>
              <span className={styles.subTotal}>
                Subtotal ({totalItems} items)
              </span>
              <span className={styles.subTotalPrice}>
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div>
              <span className={styles.delivery}>Delivery</span>
              <span className={styles.deliveryPrice}>Free</span>
            </div>

            <div className={styles.total}>
              <strong>Total</strong>
              <strong className={styles.totalPrice}>
                ${subtotal.toFixed(2)}
              </strong>
            </div>
          </div>

          <button type="button" className={styles.payButton}>
            <LockKeyhole size={16} />
            Pay ${subtotal.toFixed(2)}
          </button>

          <p className={styles.paymentNote}>
            Payments are processed securely by Paystack. You will confirm in the
            Paystack window.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
