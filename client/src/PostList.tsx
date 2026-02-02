import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPosts } from "./api";
import type { PostSummary } from "./types";

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostList() {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (posts.length === 0) return <div className="empty">No posts yet.</div>;

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article key={post.slug} className="post-card">
          <Link to={`/blog/${post.slug}`}>
            <h2>{post.title}</h2>
          </Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
