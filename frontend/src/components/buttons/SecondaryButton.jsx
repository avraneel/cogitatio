import { NavLink } from "react-router";
import btnStyles from "../../css/button.module.css";

export default function SecondaryButton({ text, url }) {
  return (
    <NavLink to={url} className={btnStyles.buttonSecondary}>
      {text}
    </NavLink>
  );
}
