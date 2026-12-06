import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../components/Home";

test("loads and displays home page", () => {
  render(<Home />);

  expect(screen.getByRole("heading")).toHaveTextContent("Cogitatio");
});
