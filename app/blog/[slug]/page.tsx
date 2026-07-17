import Link from "next/link";
import { getAllPosts, getPostBySlug } from "../../lib/posts";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }));
}

export default async function BlogPost({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;

  if (!slug || slug === "undefined") notFound();

  try {
    const post = await getPostBySlug(slug);
    return (
      <main className="min-h-screen bg-gray-950 text-gray-100 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-blue-400 text-sm hover:text-blue-300 mb-8 block">
            ← Back to blog
          </Link>
          <p className="text-blue-400 text-xs font-mono mb-2">{post.date}</p>
          <h1 className="text-4xl font-bold text-white mb-8">{post.title}</h1>
          <div
            className="prose prose-invert prose-blue max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </main>
    );
  } catch {
    return notFound();
  }
}