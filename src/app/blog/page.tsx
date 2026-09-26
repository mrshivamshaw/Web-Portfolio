import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles by Shivam Shaw on AI engineering, RAG, infrastructure and full-stack development.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const posts = getAllPosts();
  return (
    <section className="container-x pb-12 pt-32">
      <span className="label">Writing</span>
      <h1 className="display mt-6 text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
        Notes from <em className="text-accent">shipping</em>.
      </h1>
      <ul className="mt-16 divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} data-cursor="Read ↗" className="group grid gap-2 py-8 md:grid-cols-[160px_1fr_auto] md:gap-8">
              <span className="label pt-1">{formatDate(p.date)}</span>
              <span>
                <span className="text-2xl font-medium tracking-tight group-hover:text-accent">{p.title}</span>
                {p.draft && <span className="chip ml-3 align-middle">Draft</span>}
                <span className="mt-2 block text-muted">{p.description}</span>
                <span className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </span>
              </span>
              <span className="label pt-1">{p.readingTime} min</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
