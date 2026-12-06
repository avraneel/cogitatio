import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../components/Home";

test("loads and displays the title", () => {
  render(<Home />);

  expect(screen.getByRole("heading")).toHaveTextContent("Cogitatio");
});

test("loads and displays register and signup buttons", () => {
  render(<Home />);

  expect(screen.getByRole("button", { name: /register/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
});
