import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "../components/Login";

test("loads correct heading", () => {
  render(<Login />);

  screen.getByRole("heading", { name: /login/i }).toBeInTheDocument();
});

test("displays the username input field", () => {
  const username = screen.getByLabelText("Username *");
  expect(username).toBeVisible();
  expect(username).toBeRequired();
  expect(username).toHaveAttribute("name", "username");
});

test("displays the password input field", () => {
  const passwd = screen.getByLabelText("Password *");
  expect(passwd).toBeVisible();
  expect(passwd).toBeRequired();
  expect(passwd).toHaveAttribute("type", "password");
  expect(passwd).toHaveAttribute("name", "password");
});
