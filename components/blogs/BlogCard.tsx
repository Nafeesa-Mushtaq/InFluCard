import Image from "next/image";
import Link from "next/link";

import type { BlogMeta } from "@/lib/blogs";
import { blogsCopy } from "@/lib/content";
import { formatDate } from "@/lib/utils";

import styles from "./blog.module.css";

/**
 * The original alternating blog panel — square-cornered violet block, copy on
 * one side, image on the other, direction flipping every other card.
 */
export function BlogCard({
  blog,
  reversed,
}: {
  blog: BlogMeta;
  reversed: boolean;
}) {
  return (
    <article
      className={`${styles.blogCard} ${reversed ? styles.reverse : styles.normal}`}
    >
      <div className={styles.blogText}>
        <div className={styles.blogMeta}>
          <span className={styles.blogCategory}>{blog.category}</span>
          <time dateTime={blog.date}>{formatDate(blog.date)}</time>
          <span>
            {blog.minutes} {blogsCopy.list.readingTimeSuffix}
          </span>
        </div>

        <h2>
          <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
        </h2>

        <div className={styles.titleLine} />

        <p>{blog.excerpt.split(" ").slice(0, 100).join(" ")}</p>

        <button type="button" className={styles.readMoreBtn} tabIndex={-1}>
          {blogsCopy.list.readMore}
        </button>
      </div>

      <div className={styles.blogImage}>
        <Image
          src={blog.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={styles.image}
        />
      </div>
    </article>
  );
}
