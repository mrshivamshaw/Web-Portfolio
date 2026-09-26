import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { meta } = post;
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.tags,
    alternates: { canonical: `/blog/${meta.slug}` },
    openGraph: { type: "article", title: meta.title, description: meta.description, publishedTime: meta.date },
    robots: meta.draft ? { index: false, follow: true } : undefined,
  };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta, content } = post;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    url: `${site.url}/blog/${meta.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: meta.tags.join(", "),
  };

  return (
    <article className="container-x pb-12 pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="label link-underline">← All writing</Link>
      <header className="mt-10 max-w-4xl">
        <div className="label flex flex-wrap gap-4">
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span>{meta.readingTime} min read</span>
          {meta.draft && <span className="text-accent">Draft</span>}
        </div>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{meta.title}</h1>
        <p className="mt-6 text-xl text-muted">{meta.description}</p>
      </header>
      <div className="prose-custom mt-12">
        <MDXRemote source={content} />
      </div>
    </article>
  );
}
