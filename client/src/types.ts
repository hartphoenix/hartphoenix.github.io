export interface PostSummary {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
}

export interface Post extends PostSummary {
  content: string;
}
