import Image from "next/image";
import { freelance, testimonials } from "@/data/freelance";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";

function BrowserFrame({ url, image, title }: { url?: string; image?: string; title: string }) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "preview.coming-soon";
  return (
    <div className="m-3 overflow-hidden rounded-xl border border-line bg-bg">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex-1 truncate rounded-md bg-card px-2.5 py-1 text-center font-mono text-[0.65rem] text-muted">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px) 100vw, 400px"
            className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <div className="shimmer absolute inset-0 p-5">
            {/* skeleton of a website */}
            <div className="h-3 w-1/3 rounded bg-line" />
            <div className="mt-5 h-6 w-3/4 rounded bg-line" />
            <div className="mt-2 h-6 w-1/2 rounded bg-line" />
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="aspect-square rounded bg-line/70" />
              <div className="aspect-square rounded bg-line/70" />
              <div className="aspect-square rounded bg-line/70" />
            </div>
            <span className="label absolute bottom-3 right-4">Preview soon</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function Freelance() {
  return (
    <section id="freelance" className="container-x scroll-mt-20 py-24" aria-labelledby="freelance-title">
      <SectionHeading
        index="03"
        id="freelance-title"
        title="Freelance work"
        description="Production websites shipped for clients — responsive, fast, and built to convert."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {freelance.map((f, i) => {
          const Wrapper = f.url ? "a" : "div";
          return (
            <Reveal key={f.title} delay={i * 0.06}>
              <SpotlightCard className="h-full overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-fg/20">
                <Wrapper
                  {...(f.url ? { href: f.url, target: "_blank", rel: "noopener noreferrer", "data-cursor": "Visit site ↗" } : {})}
                  className="group flex h-full flex-col"
                >
                  <BrowserFrame url={f.url} image={f.image} title={f.title} />
                  <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-3">
                    <span className="label">
                      {String(i + 1).padStart(2, "0")} / {f.client}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">{f.title}</h3>
                    <p className="text-muted">{f.description}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-3">
                      {f.stack.map((s) => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                  </div>
                </Wrapper>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h3 className="display text-3xl font-semibold tracking-tight md:text-4xl">
            Kind <em className="text-accent">words</em>
          </h3>
          <span className="label">From clients & teammates</span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <SpotlightCard
                className={`flex h-full flex-col justify-between gap-8 rounded-2xl p-7 ${
                  t.placeholder ? "border border-dashed border-line" : "border border-line bg-card"
                }`}
              >
                <div>
                  <span className="serif-em block text-6xl leading-none text-accent" aria-hidden>
                    “
                  </span>
                  <blockquote className={`serif-em -mt-4 text-2xl leading-snug ${t.placeholder ? "text-muted" : ""}`}>
                    {t.quote}
                  </blockquote>
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-line font-medium" aria-hidden>
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="label block">{t.role}</span>
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
