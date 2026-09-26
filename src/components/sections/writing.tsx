import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";
import { SectionHeading } from "@/components/section-heading";

export function Writing() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section id="writing" className="container-x scroll-mt-20 py-24" aria-labelledby="writing-title">
      <SectionHeading
        index="04"
        id="writing-title"
        title="Writing"
        description="Notes on AI engineering, infra and the things I learn shipping them."
      />
      <ul className="divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              data-cursor="Read ↗"
              className="group grid gap-2 py-6 md:grid-cols-[160px_1fr_auto] md:items-center md:gap-8"
            >
              <span className="label">{formatDate(p.date)}</span>
              <span>
                <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent">{p.title}</span>
                {p.draft && <span className="chip ml-3 align-middle">Draft</span>}
                <span className="mt-1 block text-muted">{p.description}</span>
              </span>
              <span className="label">{p.readingTime} min ↗</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/blog" className="link-underline mt-8 inline-block font-medium">
        All writing ↗
      </Link>
    </section>
  );
}
