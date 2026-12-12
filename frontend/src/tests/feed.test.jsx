import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Feed from "../components/Feed";
import { faker } from "@faker-js/faker";

test("loads and displays the title", () => {
  render(<Feed />);

  expect(screen.getByRole("heading")).toHaveTextContent(/feed/i);
});

test("displays the feed", () => {
  const posts = [];

  for (let i = 0; i < 15; i++) {
    posts.push({
      tite: faker.lorem.lines(1),
      body: faker.lorem.paragraphs(),
    });
  }

  render(<Feed posts={posts} />);
});
