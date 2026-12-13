import styles from "../css/feed.module.css";

export default function Feed({ posts }) {
  let postComponents = [];
  if (posts) {
    postComponents = posts.map((post) => (
      <li key={post.id}>
        <PostItem title={post.title} body={post.body} />
      </li>
    ));
  }

  return (
    <div className={styles.feedParentContainer}>
      <h1>Feed</h1>
      <div>
        <ul className={styles.feedContainer}>{postComponents}</ul>
      </div>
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
