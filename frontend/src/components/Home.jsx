import styles from "../css/home.module.css";
import PrimaryButton from "./buttons/PrimaryButton";
import Logo from "./Logo";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <Logo />
      <h1>Cogitatio</h1>
      <div className={styles.buttonPanel}>
        <PrimaryButton url="/auth/register" text="Register" />
        <PrimaryButton url="/auth/login" text="Login" />
      </div>
    </div>
  );
}
