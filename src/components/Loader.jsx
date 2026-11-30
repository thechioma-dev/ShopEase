import styles from "./Loader.module.css";

function Loader({ message = "Loading..." }) {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.spinner}></div>
      <p>{message}</p>
    </div>
  );
}

export default Loader;
