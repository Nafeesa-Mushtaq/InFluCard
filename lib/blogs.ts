import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { readingTime } from "@/lib/utils";

export type BlogMeta = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  author: string;
  featured: boolean;
  minutes: number;
};

export type Blog = BlogMeta & { content: string };

const CONTENT_DIR = path.join(process.cwd(), "content");

function toMeta(slug: string, raw: string): Blog {
  const { data, content } = matter(raw);

  return {
    slug,
    title: (data.title as string) ?? "Untitled",
    description: (data.description as string) ?? "",
    excerpt: (data.excerpt as string) ?? (data.description as string) ?? "",
    date: (data.date as string) ?? "",
    category: (data.category as string) ?? "General",
    tags: (data.tags as string[]) ?? [],
    image: (data.image as string) ?? "/blog.webp",
    author: (data.author as string) ?? "Team InFluCard",
    featured: Boolean(data.featured),
    minutes: readingTime(content),
    content,
  };
}

/** Every post, newest first. */
export function getAllBlogs(): Blog[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
      return toMeta(file.replace(/\.md$/, ""), raw);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogSlugs(): string[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getBlog(slug: string): Blog | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return toMeta(slug, fs.readFileSync(filePath, "utf-8"));
}

/** Categories present in the content folder, ordered by post count. */
export function getCategories(blogs: BlogMeta[]): string[] {
  const counts = new Map<string, number>();
  for (const blog of blogs) {
    counts.set(blog.category, (counts.get(blog.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([category]) => category);
}
