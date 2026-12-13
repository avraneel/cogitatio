import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Register from "../components/Register";
import { MemoryRouter } from "react-router";

test("loads correct heading", () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("heading", { name: /register/i }),
  ).toBeInTheDocument();
});

test("displays the username input field", () => {
  render(
    <MemoryRouter>
      <Register />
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
      <Register />
    </MemoryRouter>,
  );
  const passwd = screen.getByLabelText("Password *");
  expect(passwd).toBeVisible();
  expect(passwd).toBeRequired();
  expect(passwd).toHaveAttribute("type", "password");
  expect(passwd).toHaveAttribute("name", "password");
});

test("displays the confirm password input field", () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
  const confirmPasswd = screen.getByLabelText("Confirm Password *");
  expect(confirmPasswd).toBeVisible();
  expect(confirmPasswd).toBeRequired();
  expect(confirmPasswd).toHaveAttribute("type", "password");
  expect(confirmPasswd).toHaveAttribute("name", "confirm-password");
});

test("displays the submit button", () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );

  expect(screen.getByRole("button", { name: /register/i })).toBeInTheDocument();
});
