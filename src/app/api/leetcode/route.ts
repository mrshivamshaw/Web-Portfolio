import { site } from "@/data/site";

export const revalidate = 3600;

const QUERY = `query($u:String!){
  matchedUser(username:$u){
    profile{ranking}
    submitStatsGlobal{acSubmissionNum{difficulty count}}
  }
}`;

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query: QUERY, variables: { u: site.handles.leetcode } }),
      next: { revalidate },
    });
    if (!res.ok) throw new Error();
    const j = await res.json();
    const u = j?.data?.matchedUser;
    if (!u) throw new Error();
    const nums: { difficulty: string; count: number }[] = u.submitStatsGlobal.acSubmissionNum;
    const get = (d: string) => nums.find((n) => n.difficulty === d)?.count ?? 0;
    return Response.json({
      total: get("All"),
      easy: get("Easy"),
      medium: get("Medium"),
      hard: get("Hard"),
      ranking: u.profile?.ranking ?? null,
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
