import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import styles from "./SignInForm.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignInForm() {
  const [isSignIn, setIsSignIn] = useState(true);

  // Sign in states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Create account states
  const [displayName, setDisplayName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  async function handleCreateAccount(e) {
    e.preventDefault();
    if (!registerEmail && !registerPassword) return;

    try {
      const userDetails = await createUserWithEmailAndPassword(
        auth,
        registerEmail,
        registerPassword,
      );

      await updateProfile(userDetails.user, {
        displayName,
      });

      // console.log(userDetails.user);

      setDisplayName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("This email already has an account");
      } else {
        console.log(error.message);
      }
    }
  }

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const user = await signInWithEmailAndPassword(
        auth,
        loginEmail,
        loginPassword,
      );

      setLoginEmail("");
      setLoginPassword("");

      navigate("/dashboard");

      console.log("Login successful!", user);
    } catch (error) {
      console.log(error.message);
    }
  }

  return isSignIn ? (
    <div className={styles.signInForm}>
      <div className={styles.logo}>
        <img src="/shopease-logo.png" alt="ShopEase logo" />
      </div>
      <div className={styles.signInContainer}>
        <div>
          <h1>Welcome back</h1>
          <p>Sign in to see your cart, wishlist, and orders.</p>
        </div>

        <div className={styles.signInButtons}>
          <button
            className={styles.signInButton}
            onClick={() => setIsSignIn(true)}
          >
            Sign in
          </button>

          <button
            className={styles.createAccountButton}
            onClick={() => setIsSignIn(false)}
          >
            Create account
          </button>
        </div>
        <form onSubmit={handleLogin}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
            <p>Enter a valid email address</p>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
          </div>

          <div className={styles.forgotPassword}>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit" className={styles.actionButton}>
            Sign in
          </button>
        </form>
      </div>
    </div>
  ) : (
    <div className={styles.signInForm}>
      <div className={styles.logo}>
        <img src="/shopease-logo.png" alt="ShopEase logo" />
      </div>
      <div className={styles.signInContainer}>
        <div>
          <h1>Create your account</h1>
          <p>Save your cart and wishlist across devices.</p>
        </div>

        <div className={styles.signInButtons}>
          <button
            className={styles.signInButton}
            onClick={() => setIsSignIn(true)}
          >
            Sign in
          </button>

          <button
            className={styles.createAccountButton}
            onClick={() => setIsSignIn(false)}
          >
            Create account
          </button>
        </div>
        <form onSubmit={handleCreateAccount}>
          <div className={styles.inputGroup}>
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={registerEmail}
              onChange={(e) => setRegisterEmail(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Create password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
            />
            <p>At least 8 characters, with a number.</p>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button className={styles.actionButton} type="submit">
            Create account
          </button>
        </form>

        <p className={styles.signIn}>
          Already have an account?
          <button
            className={styles.textButton}
            onClick={() => setIsSignIn(true)}
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignInForm;
