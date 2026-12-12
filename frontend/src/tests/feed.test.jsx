import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Feed from "../components/Feed";

test("loads and displays the title", () => {
  render(<Feed />);

  expect(screen.getByRole("heading")).toHaveTextContent(/feed/i);
});

test("displays the feed", () => {
  render(<Feed />);
});
