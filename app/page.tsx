import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

const skills = [
  { cat: "Backend", items: ["Python", "FastAPI", "Django", "Node.js", "C# .NET"] },
  { cat: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { cat: "DevOps", items: ["Docker", "Kubernetes (K3s)", "GitHub Actions", "CI/CD"] },
  { cat: "Database", items: ["MongoDB", "PostgreSQL", "SQL Server", "Redis"] },
  { cat: "Cloud", items: ["DigitalOcean", "AWS", "Linux", "Nginx"] },
];

const projects = [
  {
    title: "HR Management System",
    desc: "Full-stack HR system with Django admin UI and FastAPI REST API, deployed to Kubernetes (K3s) on DigitalOcean with GitHub Actions CI/CD pipeline.",
    tech: ["Django", "FastAPI", "MongoDB", "Kubernetes", "Docker", "GitHub Actions"],
    url: "https://github.com/waiyanaung/hr-system",
  },
  {
    title: "SCADA Monitoring System",
    desc: "Real-time SCADA monitoring dashboard built with Next.js and FastAPI, with cross-machine authentication.",
    tech: ["Next.js", "FastAPI", "PostgreSQL"],
    url: "https://github.com/waiyanaung/SCADA",
  },
  {
    title: "Smart Leave Portal",
    desc: "Leave management system with Django/FastAPI backend, Vue frontend, and automated leave balance calculations following Singapore MOM rules.",
    tech: ["Django", "FastAPI", "Vue.js", "PostgreSQL"],
    url: "#",
  },
];

export default async function Home() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-gray-950/80 backdrop-blur border-b border-gray-800 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-white">Wai Yan Aung</span>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <Link href="/blog" className="hover:text-white transition">Blog</Link>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 max-w-5xl mx-auto">
        <p className="text-blue-400 text-sm font-mono mb-4">Hello, I am</p>
        <h1 className="text-5xl font-bold text-white mb-4">Wai Yan Aung</h1>
        <h2 className="text-2xl text-gray-400 mb-6">Lead Web Developer & DevOps Engineer</h2>
        <p className="text-gray-400 max-w-2xl text-lg leading-relaxed mb-8">
          15+ years building scalable backend systems across Myanmar and Singapore.
          Specialising in Python, .NET, microservices, and cloud-native deployments
          with Docker and Kubernetes.
        </p>
        <div className="flex gap-4">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition">
            View Projects
          </a>
          <a href="#contact" className="border border-gray-700 hover:border-gray-500 text-gray-300 px-6 py-3 rounded-lg font-medium transition">
            Contact Me
          </a>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {skills.map(s => (
              <div key={s.cat} className="bg-gray-800 rounded-xl p-4">
                <h3 className="text-blue-400 font-semibold text-sm mb-3">{s.cat}</h3>
                <ul className="space-y-1">
                  {s.items.map(i => (
                    <li key={i} className="text-gray-300 text-sm">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map(p => (
              <div key={p.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition">
                <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map(t => (
                    <span key={t} className="text-xs bg-blue-900/40 text-blue-300 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
                <a href={p.url} target="_blank" className="text-blue-400 text-sm hover:text-blue-300 transition">
                  View on GitHub →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-white">Latest Posts</h2>
            <Link href="/blog" className="text-blue-400 hover:text-blue-300 text-sm transition">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`}
                className="bg-gray-800 rounded-xl p-6 hover:border-blue-500 border border-gray-700 transition block">
                <p className="text-blue-400 text-xs font-mono mb-2">{p.date}</p>
                <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-gray-400 mb-8">Open to new opportunities in Singapore and Bangkok.</p>
          <div className="flex justify-center gap-6">
            <a href="mailto:waiyan.office@gmail.com" className="text-gray-400 hover:text-white transition">waiyan.office@gmail.com</a>
            <a href="https://github.com/waiyanaung" target="_blank" className="text-gray-400 hover:text-white transition">GitHub</a>
            <a href="https://linkedin.com/in/waiyan-aung-0234b671" target="_blank" className="text-gray-400 hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </section>
    </main>
  );
}