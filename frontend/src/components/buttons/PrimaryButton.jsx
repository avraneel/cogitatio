import { NavLink } from "react-router";
import btnStyles from "../../css/button.module.css";

export default function PrimaryButton({ text, url }) {
  return (
    <NavLink to={url} className={btnStyles.buttonPrimary}>
      {text}
    </NavLink>
  );
}
