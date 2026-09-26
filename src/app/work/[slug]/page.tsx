import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { projectJsonLd } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} — Case study`,
    description: p.tagline,
    keywords: p.stack,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.tagline, type: "article" },
  };
}

function Block({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-[220px_1fr]">
      <h2 className="label pt-1">{title}</h2>
      <ul className="space-y-3">
        {items.map((a) => (
          <li key={a} className="flex gap-3 text-lg">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="container-x pb-12 pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(slug)) }} />
      <Link href="/#work" className="label link-underline">← All work</Link>

      <header className="mt-10">
        <div className="label flex flex-wrap gap-4">
          <span>{p.category}</span>
          <span>{p.year}</span>
          <span>{p.kind === "professional" ? "Professional work" : "Personal project"}</span>
        </div>
        <h1 className="mt-6 text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">{p.title}</h1>
        <p className="mt-6 max-w-3xl text-xl text-muted">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-fill">Live site ↗</a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Source code ↗</a>
          )}
        </div>
      </header>

      {p.draft && (
        <p className="mt-10 rounded-xl border border-dashed border-line p-4 text-sm text-muted">
          This case study is being written — screenshots, metrics and deeper architecture notes are coming soon.
        </p>
      )}

      {p.image && (
        <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
          <Image src={p.image} alt={`${p.title} screenshot`} fill priority sizes="100vw" className="object-cover object-top" />
        </div>
      )}

      <div className="mt-16 space-y-12">
        <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-[220px_1fr]">
          <h2 className="label pt-1">The problem</h2>
          <p className="text-2xl leading-snug">{p.problem}</p>
        </div>
        <Block title="Approach" items={p.approach} />
        {p.architecture && (
          <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-[220px_1fr]">
            <h2 className="label pt-1">Architecture</h2>
            <ol className="flex flex-wrap items-center gap-2">
              {p.architecture.map((a, i) => (
                <li key={a} className="flex items-center gap-2">
                  <span className="rounded-lg border border-line bg-card px-3 py-2 font-mono text-sm">{a}</span>
                  {i < p.architecture!.length - 1 && <span className="text-muted" aria-hidden>→</span>}
                </li>
              ))}
            </ol>
          </div>
        )}
        <Block title="Outcomes" items={p.outcomes} />
        <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-[220px_1fr]">
          <h2 className="label pt-1">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <Link href={`/work/${next.slug}`} data-cursor="Next ↗" className="group mt-24 block border-t border-line pt-8">
        <span className="label">Next case study</span>
        <span className="mt-3 block text-4xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-6xl">
          {next.title} ↗
        </span>
      </Link>
    </article>
  );
}
