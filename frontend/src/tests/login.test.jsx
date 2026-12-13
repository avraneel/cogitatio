import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "../components/Login";
import { MemoryRouter } from "react-router";

test("loads correct heading", () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );

  expect(screen.getByRole("heading", { name: /log in/i })).toBeInTheDocument();
});

test("displays the username input field", () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );

  const username = screen.getByLabelText("Username *");
  expect(username).toBeVisible();
  expect(username).toBeRequired();
  expect(username).toHaveAttribute("name", "username");
});

test("displays the password input field", () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );

  const passwd = screen.getByLabelText("Password *");
  expect(passwd).toBeVisible();
  expect(passwd).toBeRequired();
  expect(passwd).toHaveAttribute("type", "password");
  expect(passwd).toHaveAttribute("name", "password");
});

test("displays the submit button", () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );

  expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
});
