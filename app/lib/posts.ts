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
  const files = fs.readdirSync(postsDir);
  return files
    .filter(f => f.endsWith(".md"))
    .map(f => {
      const slug = f.replace(".md", "");
      const raw = fs.readFileSync(path.join(postsDir, f), "utf8");
      const { data, excerpt } = matter(raw, { excerpt: true });
      return {
        slug,
        title: data.title,
        date: data.date,
        excerpt: excerpt || "",
        content: "",
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const raw = fs.readFileSync(path.join(postsDir, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt || "",
    content: processed.toString(),
  };
}