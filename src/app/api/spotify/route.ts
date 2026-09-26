export const dynamic = "force-dynamic";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;

type Track = {
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify: string };
};

async function accessToken() {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh! }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("token");
  return (await res.json()).access_token as string;
}

const shape = (t: Track, isPlaying: boolean) => ({
  configured: true,
  isPlaying,
  title: t.name,
  artist: t.artists.map((a) => a.name).join(", "),
  albumArt: t.album.images.at(-1)?.url ?? t.album.images[0]?.url ?? null,
  url: t.external_urls.spotify,
});

export async function GET() {
  if (!id || !secret || !refresh) return Response.json({ configured: false });
  try {
    const token = await accessToken();
    const headers = { Authorization: `Bearer ${token}` };

    const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing", { headers, cache: "no-store" });
    if (now.status === 200) {
      const j = await now.json();
      if (j?.item && j.currently_playing_type === "track") return Response.json(shape(j.item, Boolean(j.is_playing)));
    }

    const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", { headers, cache: "no-store" });
    if (recent.ok) {
      const j = await recent.json();
      const t = j?.items?.[0]?.track;
      if (t) return Response.json(shape(t, false));
    }
    return Response.json({ configured: true, isPlaying: false });
  } catch {
    return Response.json({ configured: true, error: "unavailable" }, { status: 502 });
  }
}
