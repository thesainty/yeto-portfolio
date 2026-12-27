import { getStore } from "@netlify/blobs";

/**
 * Real Global Reaction Counters + Arcade 77 / Typing WPM Leaderboard (Netlify Blobs)
 * - GET: returns { ok, reactions: { fire, respect, collab, coffee }, leaderboard: [...] }
 * - POST { type: "react", key } -> increments global reaction count
 * - POST { type: "score", name, mode, score } -> saves top 5 real visitor high scores
 */
const VALID_REACTIONS = new Set(["fire", "respect", "collab", "coffee"]);

export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, max-age=0",
  };

  try {
    const store = getStore("yeto-community-stats");
    const reactKey = "stats:reactions";
    const lbKey = "stats:leaderboard";

    const reactions = (await store.get(reactKey, { type: "json" }).catch(() => null)) || {
      fire: 0,
      respect: 0,
      collab: 0,
      coffee: 0,
    };
    const leaderboard = (await store.get(lbKey, { type: "json" }).catch(() => null)) || [];

    if (request.method === "GET") {
      return new Response(JSON.stringify({ ok: true, reactions, leaderboard }), { status: 200, headers });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));

      if (body.type === "react" && VALID_REACTIONS.has(body.key)) {
        reactions[body.key] = (Number(reactions[body.key]) || 0) + 1;
        await store.setJSON(reactKey, reactions);
        return new Response(JSON.stringify({ ok: true, reactions, leaderboard }), { status: 200, headers });
      }

      if (body.type === "score") {
        const name = String(body.name || "GUEST").replace(/[<>]/g, "").trim().slice(0, 18) || "GUEST";
        const mode = body.mode === "wpm" ? "WPM" : "PTS";
        const score = Math.min(999, Math.max(1, Math.round(Number(body.score) || 0)));
        const next = [
          ...leaderboard,
          { name: name.toUpperCase(), mode, score, ts: Date.now() },
        ]
          .sort((a, b) => b.score - a.score)
          .slice(0, 5);
        await store.setJSON(lbKey, next);
        return new Response(JSON.stringify({ ok: true, reactions, leaderboard: next }), { status: 200, headers });
      }

      return new Response(JSON.stringify({ ok: false, error: "Invalid payload" }), { status: 400, headers });
    }

    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), { status: 405, headers });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: "Stats temporarily unavailable" }), { status: 500, headers });
  }
};
