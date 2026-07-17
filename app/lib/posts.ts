import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDir = path.join(process.cwd(), "posts");

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDir)) return [];

  const files = fs.readdirSync(postsDir);

  return files
    .filter(f => f.endsWith(".md"))
    .map(f => {
      const slug = f.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(postsDir, f), "utf8");
      const { data, content } = matter(raw);
      const firstParagraph = content
        .split("\n")
        .filter(line => line.trim() && !line.startsWith("#"))
        .slice(0, 2)
        .join(" ");

      return {
        slug,
        title: data.title || slug,
        date: data.date || "",
        excerpt: data.excerpt || firstParagraph || "",
        content: "",
      };
    })
    .filter(p => p.slug && p.slug.trim() !== "")
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post> {
  if (!slug || slug === "undefined") {
    throw new Error(`Invalid slug: ${slug}`);
  }
  const filePath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Post not found: ${slug}`);
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return {
    slug,
    title: data.title || slug,
    date: data.date || "",
    excerpt: data.excerpt || "",
    content: processed.toString(),
  };
}