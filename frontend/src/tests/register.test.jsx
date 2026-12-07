import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Register from "../components/Register";

test("loads correct heading", () => {
  render(<Register />);

  screen.getByRole("heading", { name: /register/i }).toBeInTheDocument();
});
