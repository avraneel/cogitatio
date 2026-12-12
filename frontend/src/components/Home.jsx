import styles from "../css/home.module.css";
import { NavLink } from "react-router";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <h1>Cogitatio</h1>
      <NavLink to="/auth/register">Register</NavLink>
      <NavLink to="/auth/login">Login</NavLink>
    </div>
  );
}
