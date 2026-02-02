import fs from "fs";
import path from "path";
import { marked } from "marked";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "posts");
const OUTPUT_FILE = path.join(process.cwd(), "client/public/posts.json");

function slugify(filename) {
  // Remove date prefix and extension: 2026-02-02-hello-world.md -> hello-world
  return filename.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
}

function extractExcerpt(content, maxLength = 200) {
  // Strip markdown formatting and get plain text
  const text = content
    .replace(/#{1,6}\s+/g, "") // Remove headers
    .replace(/\*\*([^*]+)\*\*/g, "$1") // Remove bold
    .replace(/\*([^*]+)\*/g, "$1") // Remove italic
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Remove links
    .replace(/`[^`]+`/g, "") // Remove inline code
    .replace(/\n+/g, " ") // Collapse newlines
    .trim();

  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "...";
}

function buildPosts() {
  // Ensure posts directory exists
  if (!fs.existsSync(POSTS_DIR)) {
    console.log("No posts directory found. Creating empty posts.json");
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ posts: [] }, null, 2));
    return;
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .reverse(); // Newest first

  const posts = files.map((filename) => {
    const filepath = path.join(POSTS_DIR, filename);
    const raw = fs.readFileSync(filepath, "utf-8");
    const { data: frontmatter, content } = matter(raw);

    const slug = slugify(filename);
    const html = marked(content);

    return {
      slug,
      title: frontmatter.title || slug,
      date: frontmatter.date
        ? new Date(frontmatter.date).toISOString()
        : new Date().toISOString(),
      excerpt: frontmatter.excerpt || extractExcerpt(content),
      content: html,
    };
  });

  // Ensure output directory exists
  const outputDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ posts }, null, 2));
  console.log(`Built ${posts.length} posts to ${OUTPUT_FILE}`);
}

buildPosts();
