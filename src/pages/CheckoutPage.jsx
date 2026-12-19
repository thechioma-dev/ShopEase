import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, ChevronLeft } from "lucide-react";
import styles from "./CheckoutPage.module.css";
import { useState } from "react";
import Paystack from "@paystack/inline-js";

import { auth } from "../firebase/firebase";

function Checkout({ cartItems, onClearCart }) {
  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("Lagos");

  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const navigate = useNavigate();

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

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  async function handlePayment() {
    alert(import.meta.env.VITE_PAYMENT_URL);
    if (
      !fullname.trim() ||
      !email.trim() ||
      !phoneNumber.trim() ||
      !city.trim() ||
      !address.trim() ||
      !state
    ) {
      setPaymentError("Please enter your email address");
      return;
    }

    // Make sure the cart isn't empty
    if (cartItems.length === 0) {
      setPaymentError("Your cart is empty.");
      return;
    }

    setPaymentError("");
    setIsPaying(true);

    const user = auth.currentUser;

    if (!user) {
      setPaymentError("Please sign in to continue");
      return;
    }

    //provide an ID token for the user
    const idToken = await user.getIdToken();

    const base_url =
      import.meta.env.VITE_PAYMENT_URL || "http://localhost:5000";

    console.log("Payment URL:", base_url);

    try {
      const response = await fetch(`${base_url}/api/payment/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          // Customer information
          customer: {
            fullname,
            email,
            phoneNumber,
            city,
            address,
            state,
          },
          cartItems,
          amount: subtotal,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.status) {
        throw new Error(result.message || "Payment initialization failed");
      }

      const accessCode = result.data.access_code;

      const popup = new Paystack();

      popup.resumeTransaction(accessCode, {
        // this runs is the payment is successful
        onSuccess: async (transaction) => {
          try {
            const verificationResponse = await fetch(
              `${base_url}/api/payment/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${idToken}`,
                },
                body: JSON.stringify({
                  reference: transaction.reference,
                }),
              },
            );

            const verificationResult = await verificationResponse.json();

            if (!verificationResponse.ok || !verificationResult.status) {
              throw new Error(
                verificationResult.message || "Payment verification failed.",
              );
            }

            console.log("Verified payment:", verificationResult.data);

            try {
              await onClearCart();
            } catch (error) {
              console.error("Unable to clear cart:", error);
            }

            navigate(`/payment-success/${verificationResult.data.reference}`);
          } catch (error) {
            console.error("Verification error:", error);
            setPaymentError(error.message || "Unable to verify payment.");
          }
        },

        // This runs if the customer cancels the payment
        onCancel: () => {
          setPaymentError("Payment was cancelled.");
        },

        // This runs if the popup encounters an error
        onError: (error) => {
          setPaymentError(error.message || "Unable to load payment.");
        },
      });
    } catch (error) {
      console.error("Payment error:", error);

      setPaymentError(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setIsPaying(false);
    }
  }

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
                <input
                  type="text"
                  id="fullName"
                  placeholder="Your Name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="ada.okafor@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone number</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="0803 123 4567"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.formGroupCity}>
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="address">Delivery address</label>
              <input
                type="text"
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="state">State</label>

              <select
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
              >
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
            {cartItems.map((item) => (
              <div key={item.id} className={styles.orderItem}>
                <div className={styles.productImage}>
                  <img src={item.thumbnail} alt={item.name} />

                  <span className={styles.quantity}>{item.quantity}</span>
                </div>

                <p className={styles.productName}>{item.title}</p>

                <span className={styles.productPrice}>
                  ₦{(item.price * item.quantity).toLocaleString("en-NG")}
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
                ₦{subtotal.toLocaleString("en-NG")}
              </span>
            </div>

            <div>
              <span className={styles.delivery}>Delivery</span>
              <span className={styles.deliveryPrice}>Free</span>
            </div>

            <div className={styles.total}>
              <strong>Total</strong>
              <strong className={styles.totalPrice}>
                ₦{subtotal.toLocaleString("en-NG")}
              </strong>
            </div>
          </div>

          <button
            type="button"
            className={styles.payButton}
            disabled={isPaying}
            onClick={handlePayment}
          >
            <LockKeyhole size={16} />
            {isPaying
              ? "Initializing payment..."
              : ` Pay ₦${subtotal.toLocaleString("en-NG")}`}
          </button>

          {paymentError && (
            <p role="alert" className={styles.paymentNote}>
              {paymentError}
            </p>
          )}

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
