import { CheckIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import styles from "./PaymentSuccessPage.module.css";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

function PaymentSuccessPage() {
  const { reference } = useParams();
  const [orderItems, setOrderItems] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrder() {
      try {
        const user = auth.currentUser;

        if (!user) {
          setError("Please sign in to view this order");
          return;
        }

        const orderRef = doc(db, "users", user.uid, "orders", reference);

        const orderSnapshot = await getDoc(orderRef);

        if (!orderSnapshot.exists()) {
          setError("Order not found.");
          return;
        }

        setOrderItems({
          id: orderSnapshot.id,
          ...orderSnapshot.data(),
        });
      } catch (error) {
        console.error("Error fetching order:", error);
        setError("Unable to retrieve your order.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrder();
  }, [reference]);

  if (loading) {
    return <p>Loading your order details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!orderItems) {
    return <p>Order not found.</p>;
  }

  const { fullname, email } = orderItems.customer;

  return (
    <section className={styles.paymentSuccess}>
      <div className={styles.successDescription}>
        <div className={styles.successIcon}>
          <CheckIcon />
        </div>
        <h2>Payment successful</h2>
        <p>
          Thanks, {fullname}. Your order has been placed and a recipt is on its
          way to
          {email}
        </p>
      </div>

      <div className={styles.orderItems}>
        {orderItems &&
          orderItems.items.map((item) => (
            <div key={item.id} className={styles.orderItem}>
              <div className={styles.productImage}>
                <img src={item.thumbnail} alt={item.title} />

                <span className={styles.quantity}>{item.quantity}</span>
              </div>

              <p className={styles.productName}>{item.title}</p>

              <span className={styles.productPrice}>
                ₦{(item.price * item.quantity).toLocaleString("en-NG")}
              </span>
            </div>
          ))}

        <div className={styles.orderDetails}>
          <div className={styles.orderDetail}>
            <p>Order number </p>
            <span>{orderItems.orderNumber}</span>
          </div>
          <div className={styles.orderDetail}>
            <p>Paystack reference </p>
            <span>{orderItems.paymentReference}</span>
          </div>
          <div className={styles.orderDetail}>
            <p>Amount paid</p>
            <span>₦{orderItems.amount.toLocaleString("en-NG")}</span>
          </div>
        </div>
      </div>

      <button className={styles.continueShopping}>
        <Link to="/dashboard">Continue Shopping</Link>
      </button>
    </section>
  );
}

export default PaymentSuccessPage;
