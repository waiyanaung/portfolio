import Link from "next/link";
import { getAllPosts } from "../lib/posts";

export default function Blog() {
  const posts = getAllPosts();
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-blue-400 text-sm hover:text-blue-300 mb-8 block">← Back home</Link>
        <h1 className="text-4xl font-bold text-white mb-12">Blog</h1>
        <div className="space-y-6">
          {posts.map(p => (
            <Link key={p.slug} href={`/blog/${p.slug}`}
              className="block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition">
              <p className="text-blue-400 text-xs font-mono mb-2">{p.date}</p>
              <h2 className="text-white font-semibold text-xl mb-2">{p.title}</h2>
              <p className="text-gray-400 text-sm">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}