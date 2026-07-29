import type { Metadata } from "next";

import { BlogExplorer } from "@/components/blogs/BlogExplorer";
import { BlogsHero } from "@/components/blogs/BlogsHero";
import { getAllBlogs, getCategories } from "@/lib/blogs";
import { blogsCopy } from "@/lib/content";

export const metadata: Metadata = {
  title: `${blogsCopy.hero.title} ${blogsCopy.hero.titleAccent}`,
  description: blogsCopy.hero.body,
};

export default function BlogsPage() {
  const blogs = getAllBlogs();
  const categories = getCategories(blogs);

  // The article body isn't needed on the index — strip it so it doesn't get
  // serialised into the client payload for every post.
  const list = blogs.map((blog) => {
    const { content, ...meta } = blog;
    void content;
    return meta;
  });

  return (
    <>
      <BlogsHero count={list.length} />
      <BlogExplorer blogs={list} categories={categories} />
    </>
  );
}
