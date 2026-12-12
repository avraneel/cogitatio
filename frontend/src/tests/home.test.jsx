import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../components/Home";
import { MemoryRouter } from "react-router";

test("loads and displays the title", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading")).toHaveTextContent(/cogitatio/i);
});

test("loads and displays register and signup buttons", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  expect(screen.getByRole("link", { name: /register/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /login/i })).toBeInTheDocument();
});
