import { site } from "@/data/site";
import { projects } from "@/data/projects";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: "mrshivamshaw",
        url: site.url,
        image: `${site.url}/images/profile.jpg`,
        email: `mailto:${site.email}`,
        jobTitle: "Information Technology Engineer",
        worksFor: { "@type": "Organization", name: "Keysight Technologies", url: "https://www.keysight.com" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Asansol Engineering College" },
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: ["Generative AI", "RAG", "AI Agents", "Full-Stack Development", "Next.js", "Django", "Node.js", "Salesforce"],
        sameAs: Object.values(site.socials),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };
}

export function projectJsonLd(slug: string) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.tagline,
    url: `${site.url}/work/${p.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: p.stack.join(", "),
    ...(p.repo ? { codeRepository: p.repo } : {}),
  };
}
