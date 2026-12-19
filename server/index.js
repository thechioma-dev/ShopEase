import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { createRequire } from "node:module";
import { randomBytes } from "node:crypto";

dotenv.config();

const require = createRequire(import.meta.url);

// const serviceAccount = require("./serviceAccountKey.json");

// const firebaseApp = initializeApp({
//   credential: cert(serviceAccount),
// });

const firebaseApp = initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const db = getFirestore(firebaseApp);

const adminAuth = getAuth(firebaseApp);

const app = express();

app.use(cors());
app.use(express.json());

//test route
app.get("/", (req, res) => {
  res.send("ShopEase backend is running!");
});

// Middleware to authenticate customers
async function authenticateUser(req, res, next) {
  // Get the authorization header sent by the frontend
  const authHeader = req.headers.authorization;

  // Check whether the header contains a Bearer token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required.",
    });
  }

  // Extract the actual Firebase token
  const idToken = authHeader.split(" ")[1];

  try {
    // Ask Firebase Admin to verify the token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Attach the authenticated customer's information to the request
    req.user = decodedToken;

    // Allow the request to continue
    next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired authentication token.",
    });
  }
}

//paystack payment initialization route

app.post("/api/payment/initialize", authenticateUser, async (req, res) => {
  const { customer, cartItems } = req.body;

  if (!customer?.email || !Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({
      message: "Valid customer email and cart items are required.",
    });
  }

  //to get the amount from the backend
  try {
    let totalAmount = 0;

    for (const item of cartItems) {
      const productResponse = await axios.get(
        `https://dummyjson.com/products/${item.id}`,
      );

      const product = productResponse.data;

      totalAmount += product.price * item.quantity;
    }

    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email: customer.email,
        amount: Math.round(totalAmount * 100),
        currency: "NGN",
        metadata: {
          userId: req.user.uid,

          customer: {
            fullname: customer.fullname,
            email: customer.email,
            phoneNumber: customer.phoneNumber,
            city: customer.city,
            address: customer.address,
            state: customer.state,
          },

          // Store only the product IDs and quantities
          cartItems: cartItems.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    res.status(200).json({
      status: true,
      data: response.data.data,
    });
  } catch (error) {
    console.error(
      "Paystack initialization error:",
      error.response?.data || error.message,
    );

    res.status(500).json({
      message: error.response?.data?.message || "Unable to initialize payment.",
    });
  }
});

//payment verification route

// Route for verifying payment and saving the order
app.post("/api/payment/verify", authenticateUser, async (req, res) => {
  // Get the transaction reference from React
  const { reference } = req.body;

  if (!reference) {
    return res.status(400).json({
      message: "Transaction reference is required.",
    });
  }

  try {
    // Ask Paystack to verify the transaction
    const verificationResponse = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      },
    );

    // Get the transaction details returned by Paystack
    const transaction = verificationResponse.data.data;

    // Get the original order information attached during initialization
    const metadata = transaction.metadata;

    // Confirm that the transaction belongs to the signed-in customer
    if (!metadata || metadata.userId !== req.user.uid) {
      return res.status(403).json({
        message: "This transaction does not belong to this customer.",
      });
    }

    // Get the original cart items from Paystack metadata
    const cartItems = metadata.cartItems;

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({
        message: "Invalid order information.",
      });
    }

    // Recalculate the order total using DummyJSON prices
    let expectedAmount = 0;
    const orderItems = [];

    for (const item of cartItems) {
      // Validate the product ID and quantity
      if (
        !Number.isInteger(item.id) ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity.",
        });
      }

      // Retrieve the product from DummyJSON
      const productResponse = await axios.get(
        `https://dummyjson.com/products/${item.id}`,
      );

      const product = productResponse.data;

      // Calculate the product's total price
      expectedAmount += product.price * item.quantity;

      // Keep a snapshot of the product information for the order
      orderItems.push({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: item.quantity,
        thumbnail: product.thumbnail,
      });
    }

    // Convert the expected amount from naira to kobo
    expectedAmount = Math.round(expectedAmount * 100);

    // Confirm the payment status, amount and currency
    if (
      transaction.status !== "success" ||
      transaction.amount !== expectedAmount ||
      transaction.currency !== "NGN"
    ) {
      return res.status(400).json({
        message: "Payment could not be verified.",
      });
    }

    // Save the order under the authenticated customer's account
    const orderRef = db
      .collection("users")
      .doc(req.user.uid)
      .collection("orders")
      .doc(reference);

    const existingOrder = await orderRef.get();

    const orderNumber = existingOrder.exists
      ? existingOrder.data().orderNumber
      : `SHO-${randomBytes(4).toString("hex").toUpperCase()}`;

    await orderRef.set({
      orderNumber,
      customer: metadata.customer,
      items: orderItems,
      amount: expectedAmount / 100,
      currency: "NGN",
      paymentReference: reference,
      paymentStatus: "success",
      createdAt: new Date(),
    });

    // Return the verified order to React
    res.status(200).json({
      status: true,
      message: "Payment verified and order saved successfully.",
      data: {
        reference,
        amount: expectedAmount / 100,
        currency: "NGN",
        items: orderItems,
      },
    });
  } catch (error) {
    console.error(
      "Payment verification error:",
      error.response?.data || error.message,
    );

    res.status(500).json({
      message: "Unable to verify payment or save order.",
    });
  }
});

//to start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
