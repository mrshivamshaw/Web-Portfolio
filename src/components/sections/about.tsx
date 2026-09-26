import Link from "next/link";
import { capabilities, stack } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ScrollText } from "@/components/scroll-text";
import { SpotlightCard } from "@/components/spotlight-card";

const facts = [
  ["Based in", "Gurugram, India"],
  ["Currently", "IT Engineer @ Keysight"],
  ["Previously", "GrowthPurple · Pave The Way AI"],
  ["Education", "B.Tech CSE, AEC — 2026"],
  ["Problem solving", "300+ LeetCode · ex-GDGC CP Lead"],
];

export function About() {
  return (
    <section id="about" className="container-x scroll-mt-20 py-24" aria-labelledby="about-title">
      <SectionHeading index="05" id="about-title" title="About" />

      <ScrollText
        className="max-w-6xl text-[clamp(1.9rem,4.2vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.025em]"
        segments={[
          { text: "I care about the gap between an" },
          { text: "impressive demo", accent: true },
          {
            text: "and a product that actually works — AI that's grounded, infra that stays up, and interfaces people don't have to think about.",
          },
        ]}
      />

      <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="label">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m Shivam, an IT Engineer at <span className="text-fg">Keysight Technologies</span> in Gurugram, working on
              Salesforce (Apex, LWC, Flows) and AI solution integration — including guardrails for AI-generated knowledge content.
            </p>
            <p>
              Before that I built AI products at startups: a platform that turns prompts into{" "}
              <span className="text-fg">deployed full-stack apps</span>, an AI interview system with real-time video analysis,
              and a RAG-powered college counselling agent.
            </p>
            <p>When I&apos;m not shipping, I&apos;m writing about what I learned or grinding algorithm problems.</p>
            <Link href="/#contact" className="link-underline inline-block font-medium text-fg">
              Let&apos;s build something ↗
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06} className="h-full">
            <SpotlightCard className="flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors hover:border-fg/20">
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{c.title}</h3>
              <p className="text-muted">{c.body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 space-y-5">
        {Object.entries(stack).map(([group, items]) => (
          <div key={group} className="grid gap-3 border-t border-line pt-5 md:grid-cols-[200px_1fr]">
            <h3 className="label pt-1">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line px-3 py-1 text-sm transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
