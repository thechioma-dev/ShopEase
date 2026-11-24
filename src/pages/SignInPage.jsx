import SignInForm from "../components/SignInForm";
import styles from "./SignInPage.module.css";

function SignInPage() {
  return (
    <div className={styles.signInContainer}>
      <SignInForm />
    </div>
  );
}

export default SignInPage;
