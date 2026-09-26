import { site } from "@/data/site";

export const revalidate = 3600;

type Repo = { stargazers_count: number; language: string | null; fork: boolean };

export async function GET() {
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const user = site.handles.github;

  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, { headers, next: { revalidate } }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100`, { headers, next: { revalidate } }),
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error("GitHub API error");
    const u = await uRes.json();
    const repos: Repo[] = await rRes.json();
    const own = repos.filter((r) => !r.fork);

    const langs: Record<string, number> = {};
    for (const r of own) if (r.language) langs[r.language] = (langs[r.language] ?? 0) + 1;
    const topLanguages = Object.entries(langs)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    let contributions: number | null = null;
    let calendar: { date: string; level: number; count: number }[] = [];
    try {
      const c = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { next: { revalidate } });
      if (c.ok) {
        const j = await c.json();
        calendar = j.contributions ?? [];
        contributions = j.total?.lastYear ?? null;
      }
    } catch {}
    if (contributions == null && process.env.GITHUB_TOKEN) {
      const g = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{totalContributions}}}}`,
          variables: { l: user },
        }),
        next: { revalidate },
      });
      if (g.ok) {
        const j = await g.json();
        contributions = j?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
      }
    }

    return Response.json({
      repos: u.public_repos as number,
      followers: u.followers as number,
      stars: own.reduce((s, r) => s + r.stargazers_count, 0),
      topLanguages,
      contributions,
      calendar,
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
