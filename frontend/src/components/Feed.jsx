import { faker } from "@faker-js/faker";

export default function Feed() {
  const posts = [];

  for (let i = 0; i < 15; i++) {
    posts.push({
      title: faker.lorem.lines(1),
      body: faker.lorem.paragraphs(),
    });
  }

  const postComponents = posts.map((post) => (
    <li key={post.id}>
      <PostItem title={post.title} body={post.body} />
    </li>
  ));

  return (
    <div>
      <h1>Feed</h1>
      <ul>{postComponents}</ul>
    </div>
  );
}

function PostItem({ title, body }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}
