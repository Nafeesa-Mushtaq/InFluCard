import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleToc } from "@/components/blogs/ArticleToc";
import { Markdown } from "@/components/blogs/Markdown";
import { ReadingProgress } from "@/components/blogs/ReadingProgress";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { getAllBlogs, getBlog, getBlogSlugs } from "@/lib/blogs";
import { blogsCopy } from "@/lib/content";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return {};

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.description,
      publishedTime: blog.date,
      images: [blog.image],
    },
  };
}

export default async function BlogArticlePage({ params }: Params) {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) notFound();

  const all = getAllBlogs();
  const index = all.findIndex((item) => item.slug === slug);
  const next = all[(index + 1) % all.length];

  return (
    <article className="pb-24 sm:pb-32">
      <ReadingProgress />

      {/* --------------------------------- HEADER -------------------------------- */}
      <header className="relative overflow-hidden pt-[calc(3rem+var(--nav-offset))] pb-14 sm:pt-[calc(4.5rem+var(--nav-offset))]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image
            src={blog.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover opacity-25 blur-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        </div>

        <Container className="max-w-4xl">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            {blogsCopy.article.backLabel}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[0.75rem] text-subtle-foreground">
            <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              {blog.category}
            </span>
            <time dateTime={blog.date}>{formatDate(blog.date)}</time>
            <span className="size-1 rounded-full bg-current opacity-50" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {blog.minutes} {blogsCopy.list.readingTimeSuffix}
            </span>
          </div>

          <h1 className="mt-6 text-3xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance sm:text-4xl lg:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {blog.description}
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-8">
            <span className="bg-brand-gradient grid size-9 place-items-center rounded-full text-[0.7rem] font-bold text-white">
              iC
            </span>
            <span className="text-sm text-muted-foreground">{blog.author}</span>
          </div>
        </Container>
      </header>

      {/* ---------------------------------- COVER -------------------------------- */}
      <Container className="max-w-5xl">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-border">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </Container>

      {/* ---------------------------------- BODY --------------------------------- */}
      <Container className="mt-14 max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="min-w-0">
            <Markdown>{blog.content}</Markdown>

            {blog.tags.length > 0 ? (
              <div className="mt-14 flex flex-wrap gap-2 border-t border-border pt-8">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-[0.75rem] text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="order-first lg:order-none">
            <ArticleToc markdown={blog.content} />
          </aside>
        </div>
      </Container>

      {/* --------------------------------- NEXT UP -------------------------------- */}
      {next && next.slug !== blog.slug ? (
        <Container className="mt-20 max-w-5xl">
          <Link
            href={`/blogs/${next.slug}`}
            className="group flex flex-col gap-5 rounded-[2rem] border border-border bg-surface p-7 transition-all duration-500 hover:border-primary/40 hover:bg-surface-raised sm:flex-row sm:items-center sm:justify-between sm:p-9"
          >
            <div>
              <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
                {blogsCopy.article.nextLabel}
              </p>
              <p className="mt-3 max-w-xl text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
                {next.title}
              </p>
            </div>
            <span className="bg-brand-gradient grid size-11 shrink-0 place-items-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="size-5" />
            </span>
          </Link>

          <div className="mt-10 flex justify-center">
            <ButtonLink href="/blogs" variant="secondary">
              {blogsCopy.article.backLabel}
            </ButtonLink>
          </div>
        </Container>
      ) : null}
    </article>
  );
}
