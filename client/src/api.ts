import type { Post, PostSummary } from "./types";

// In production, fetch from the static JSON file
// In development, we use the same file in public/
const BASE_URL = import.meta.env.BASE_URL || "/";

let postsCache: Post[] | null = null;

async function loadPosts(): Promise<Post[]> {
  if (postsCache) return postsCache;

  const res = await fetch(`${BASE_URL}posts.json`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  postsCache = data.posts;
  return data.posts;
}

export async function fetchPosts(): Promise<PostSummary[]> {
  const posts = await loadPosts();
  // Return posts without full content for list view
  return posts.map(({ content, ...rest }) => rest);
}

export async function fetchPost(slug: string): Promise<Post> {
  const posts = await loadPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error("Post not found");
  return post;
}
