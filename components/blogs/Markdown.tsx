import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

/** Slug generator matching the anchors the table of contents links to. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (
    node &&
    typeof node === "object" &&
    "props" in node &&
    (node as { props?: { children?: React.ReactNode } }).props
  ) {
    return textOf(
      (node as { props: { children?: React.ReactNode } }).props.children,
    );
  }
  return "";
}

/**
 * `remark-gfm` gives us tables, strikethrough and task lists; `rehype-raw`
 * lets a post drop in inline HTML when markdown isn't enough. Styling comes
 * from the `.prose-influ` rules in globals.css.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-influ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          h2: ({ children: kids }) => <h2 id={slugify(textOf(kids))}>{kids}</h2>,
          h3: ({ children: kids }) => <h3 id={slugify(textOf(kids))}>{kids}</h3>,
          a: ({ href, children: kids }) => {
            const external = href?.startsWith("http");
            return (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer noopener" : undefined}
              >
                {kids}
              </a>
            );
          },
          table: ({ children: kids }) => (
            <div className="overflow-x-auto">
              <table>{kids}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
