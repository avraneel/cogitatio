import { getDefaultNormalizer, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { faker } from "@faker-js/faker";
import PostPage from "../components/PostPage";

test("displays title", () => {
  const post = {
    title: faker.lorem.lines(1),
    body: faker.lorem.paragraphs(5),
  };

  render(
    <MemoryRouter>
      <PostPage post={post} />
    </MemoryRouter>,
  );

  expect(screen.getByRole("heading")).toHaveTextContent(post.title);
});

test("displays body", () => {
  const post = {
    title: faker.lorem.lines(1),
    body: faker.lorem.paragraphs(5),
  };

  render(
    <MemoryRouter>
      <PostPage post={post} />
    </MemoryRouter>,
  );

  expect(
    screen.getByText(post.body, {
      normalizer: getDefaultNormalizer({ collapseWhitespace: false }),
    }),
  ).toBeInTheDocument();
});
