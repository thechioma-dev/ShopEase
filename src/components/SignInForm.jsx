import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import styles from "./SignInForm.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { Eye, EyeOff } from "lucide-react";

function SignInForm() {
  const [isSignIn, setIsSignIn] = useState(true);

  // Sign in states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [emailError, setEmailError] = useState(false);

  // Create account states
  const [displayName, setDisplayName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const passwordDoNotMatch =
    confirmPassword.length > 0 && registerPassword !== confirmPassword;

  async function handleCreateAccount(e) {
    e.preventDefault();

    if (passwordDoNotMatch) return;

    if (!registerEmail && !registerPassword) return;

    try {
      const userDetails = await createUserWithEmailAndPassword(
        auth,
        registerEmail,
        registerPassword,
      );

      const user = userDetails.user;

      await updateProfile(user, {
        displayName,
      });

      await setDoc(doc(db, "users", user?.uid), {
        uid: user.uid,
        name: displayName,
        email: user.email,
        role: "customer",
        createdAt: serverTimestamp(),
      });

      setDisplayName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

      navigate("/dashboard");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("This email already has an account");
      } else {
        console.log(error.message);
        console.error("registration error", error);
      }
    }
  }

  async function handleLogin(e) {
    e.preventDefault();

    setIsSubmitting(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        loginEmail,
        loginPassword,
      );

      const user = userCredential.user;

      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();

        console.log(userData.name);
        console.log(userData.email);
      } else {
        console.log("user profile not found");
      }

      setLoginEmail("");
      setLoginPassword("");

      navigate("/dashboard");

      console.log("Login successful!", user);
    } catch (error) {
      console.log(error.message);
      setError("Invalid email or password. Please try again");
    } finally {
      setIsSubmitting(false);
    }
  }

  function validateEmail(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setEmailError(value.length > 0 && !emailPattern.test(value));
  }

  function validatePassword(value) {
    const passwordPattern = /^(?=.*\d).{8,}$/;

    setPasswordError(value.length > 0 && !passwordPattern.test(value));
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
            className={isSignIn ? styles.active : styles.inactive}
            onClick={() => setIsSignIn(true)}
          >
            Sign in
          </button>

          <button
            className={!isSignIn ? styles.active : styles.inactive}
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
              onChange={(e) => {
                setLoginEmail(e.target.value);
                validateEmail(e.target.value);
              }}
            />
            {emailError && <p>Enter a valid email address</p>}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordInput}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {error && <p className={styles.errorMessage}>{error}</p>}
          </div>

          <div className={styles.forgotPassword}>
            <a href="#">Forgot password?</a>
          </div>

          <button
            type="submit"
            disabled={setIsSubmitting}
            className={styles.actionButton}
          >
            {isSubmitting ? (
              <>
                <span className={styles.buttonSpinner}></span>
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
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
            className={isSignIn ? styles.active : styles.inactive}
            onClick={() => setIsSignIn(true)}
          >
            Sign in
          </button>

          <button
            className={!isSignIn ? styles.active : styles.inactive}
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
              onChange={(e) => {
                setRegisterPassword(e.target.value);
                validatePassword(e.target.value);
              }}
            />
            {passwordError && <p>At least 8 characters, with a number.</p>}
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
            {passwordDoNotMatch && <p>Passwords do not match</p>}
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
