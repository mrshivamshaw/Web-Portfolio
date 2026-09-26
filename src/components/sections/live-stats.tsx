"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";
import { CountUp } from "@/components/count-up";
import { SpotlightCard } from "@/components/spotlight-card";

type Day = { date: string; level: number; count: number };
type GH = {
  repos: number;
  followers: number;
  stars: number;
  contributions: number | null;
  calendar: Day[];
  topLanguages: { name: string; count: number }[];
};
type LC = { total: number; easy: number; medium: number; hard: number; ranking: number | null };
type SP = { configured: boolean; isPlaying?: boolean; title?: string; artist?: string; albumArt?: string | null; url?: string };

function useJson<T>(url: string, intervalMs?: number) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch(url)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((j) => alive && setData(j))
        .catch(() => alive && setFailed(true));
    load();
    const t = intervalMs ? setInterval(load, intervalMs) : undefined;
    return () => {
      alive = false;
      if (t) clearInterval(t);
    };
  }, [url, intervalMs]);
  return { data, failed };
}

function Card({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <SpotlightCard className="flex flex-col gap-5 overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors hover:border-fg/20">
      <div className="label flex justify-between">
        <span>{title}</span>
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline">
            Profile ↗
          </a>
        )}
      </div>
      {children}
    </SpotlightCard>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="text-3xl font-semibold tracking-tight">{typeof value === "number" ? <CountUp value={value} /> : value}</div>
      <div className="label mt-1">{label}</div>
    </div>
  );
}

const Skeleton = ({ h = "h-16" }: { h?: string }) => <div className={`${h} animate-pulse rounded-lg bg-line`} />;
const Unavailable = () => <p className="text-muted">Stats unavailable right now.</p>;

// Themed levels so the calendar matches dark/light mode (no white cells)
const LEVEL_BG = [
  "var(--line)",
  "color-mix(in srgb, var(--accent) 30%, transparent)",
  "color-mix(in srgb, var(--accent) 55%, transparent)",
  "color-mix(in srgb, var(--accent) 80%, transparent)",
  "var(--accent)",
];

function Calendar({ days }: { days: Day[] }) {
  if (!days.length) return null;
  const first = new Date(days[0].date).getDay();
  const cells: (Day | null)[] = [...Array(first).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  return (
    <div className="overflow-x-auto">
      <div
        className="grid min-w-[680px] grid-flow-col grid-rows-7 gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
        role="img"
        aria-label="GitHub contribution calendar for the last year"
      >
        {cells.map((d, j) => (
          <span
            key={j}
            title={d ? `${d.count} contributions on ${d.date}` : undefined}
            className="aspect-square w-full rounded-[3px]"
            style={{ background: d ? LEVEL_BG[d.level] : "transparent" }}
          />
        ))}
      </div>
    </div>
  );
}

export function LiveStats() {
  const gh = useJson<GH>("/api/github");
  const lc = useJson<LC>("/api/leetcode");
  const sp = useJson<SP>("/api/spotify", 60_000);

  return (
    <section id="stats" className="container-x scroll-mt-20 py-24" aria-labelledby="stats-title">
      <SectionHeading index="06" id="stats-title" title="Live" description="Pulled in real time from the platforms I use daily." />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="GitHub" href={site.socials.github}>
          {gh.failed ? <Unavailable /> : !gh.data ? <Skeleton /> : (
            <>
              <div className="grid grid-cols-3 gap-4">
                <Stat value={gh.data.repos} label="Repos" />
                <Stat value={gh.data.stars} label="Stars" />
                <Stat value={gh.data.followers} label="Followers" />
              </div>
              <div className="flex flex-wrap gap-2">
                {gh.data.topLanguages.map((l) => (
                  <span key={l.name} className="chip">{l.name}</span>
                ))}
              </div>
            </>
          )}
        </Card>

        <Card title="LeetCode" href={`https://leetcode.com/u/${site.handles.leetcode}`}>
          {lc.failed ? <Unavailable /> : !lc.data ? <Skeleton /> : (
            <>
              <Stat value={lc.data.total} label="Problems solved" />
              <div className="space-y-2">
                {([
                  ["Easy", lc.data.easy, "#22c55e"],
                  ["Medium", lc.data.medium, "#eab308"],
                  ["Hard", lc.data.hard, "#ef4444"],
                ] as const).map(([k, v, c]) => (
                  <div key={k} className="flex items-center gap-3">
                    <span className="label w-16">{k}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                      <div className="h-full rounded-full" style={{ width: `${lc.data!.total ? (v / lc.data!.total) * 100 : 0}%`, background: c }} />
                    </div>
                    <span className="w-10 text-right font-mono text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>

        <Card title={sp.data?.isPlaying ? "Now playing" : "Last played"}>
          {!sp.data && !sp.failed ? <Skeleton /> : !sp.data?.configured || !sp.data.title ? (
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-md bg-line text-2xl" aria-hidden>♪</div>
              <div>
                <div className="font-medium">Not playing</div>
                <div className="label">Spotify</div>
              </div>
            </div>
          ) : (
            <a href={sp.data.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              {sp.data.albumArt ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={sp.data.albumArt} alt="" width={64} height={64} className="h-16 w-16 rounded-md object-cover" />
              ) : (
                <div className="h-16 w-16 rounded-md bg-line" />
              )}
              <div className="min-w-0">
                <div className="truncate font-medium group-hover:text-accent">{sp.data.title}</div>
                <div className="truncate text-muted">{sp.data.artist}</div>
                {sp.data.isPlaying && (
                  <div className="label mt-1 flex items-center gap-2">
                    <span className="pulse" /> Live on Spotify
                  </div>
                )}
              </div>
            </a>
          )}
        </Card>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-card p-6">
        <div className="label mb-4 flex justify-between">
          <span>Contribution graph</span>
          {gh.data?.contributions != null && <span>{gh.data.contributions} in the last year</span>}
        </div>
        {gh.failed ? <Unavailable /> : !gh.data ? <Skeleton h="h-[120px]" /> : (
          <>
            <Calendar days={gh.data.calendar} />
            <div className="label mt-4 flex items-center justify-end gap-1.5">
              Less
              {LEVEL_BG.map((bg) => (
                <span key={bg} className="h-3 w-3 rounded-[3px]" style={{ background: bg }} />
              ))}
              More
            </div>
          </>
        )}
      </div>
    </section>
  );
}
