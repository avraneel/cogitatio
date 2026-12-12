import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Register from "../components/Register";
import { MemoryRouter } from "react-router";

beforeEach(() => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
});

test("loads correct heading", () => {
  expect(
    screen.getByRole("heading", { name: /register/i }),
  ).toBeInTheDocument();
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

test("displays the confirm password input field", () => {
  const confirmPasswd = screen.getByLabelText("Confirm Password *");
  expect(confirmPasswd).toBeVisible();
  expect(confirmPasswd).toBeRequired();
  expect(confirmPasswd).toHaveAttribute("type", "password");
  expect(confirmPasswd).toHaveAttribute("name", "confirm-password");
});
