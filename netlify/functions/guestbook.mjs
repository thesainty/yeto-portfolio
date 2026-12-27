import { getStore } from "@netlify/blobs";

/**
 * Live Visitor Shoutout / Guestbook Wall (Netlify Functions + Netlify Blobs)
 * - GET: returns the latest 12 real visitor shoutouts
 * - POST: validates & appends a new shoutout (name, role, message, rating)
 */
const cleanText = (val, maxLen) =>
  String(val || "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);

export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, max-age=0",
  };

  try {
    const store = getStore("yeto-guestbook");
    const listKey = "entries:latest";
    const existing = (await store.get(listKey, { type: "json" }).catch(() => null)) || [];
    const entries = Array.isArray(existing) ? existing : [];

    if (request.method === "GET") {
      return new Response(JSON.stringify({ ok: true, entries }), { status: 200, headers });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const name = cleanText(body.name || "GUEST", 24) || "GUEST";
      const role = cleanText(body.role || "Explorer", 24) || "Explorer";
      const message = cleanText(body.message, 120);
      const rating = Math.min(5, Math.max(0, Number(body.rating) || 0));

      if (!message || message.length < 2) {
        return new Response(
          JSON.stringify({ ok: false, error: "Please enter a short shoutout (2–120 chars)." }),
          { status: 400, headers }
        );
      }

      const entry = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        role,
        message,
        rating,
        createdAt: new Date().toISOString(),
      };

      const updated = [entry, ...entries].slice(0, 15);
      await store.setJSON(listKey, updated);

      return new Response(JSON.stringify({ ok: true, entry, entries: updated }), {
        status: 201,
        headers,
      });
    }

    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: "Guestbook temporarily unavailable" }),
      { status: 500, headers }
    );
  }
};
