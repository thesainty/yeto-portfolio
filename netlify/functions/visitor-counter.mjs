import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";

/**
 * Real Unique-IP Visitor Counter (Netlify Functions + Netlify Blobs)
 * - Reads trusted client IP from Netlify edge header (`x-nf-client-connection-ip`)
 * - Hashes IP with SHA-256 so raw IPs are NEVER stored in plain text
 * - Increments persistent counter strictly once per unique IP address
 */
export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, max-age=0",
  };

  try {
    const rawIp =
      request.headers.get("x-nf-client-connection-ip") ||
      (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
      "unknown";

    const ipHash = crypto
      .createHash("sha256")
      .update(`yetoaberasturi.com::${rawIp}`)
      .digest("hex")
      .slice(0, 32);

    const store = getStore("yeto-unique-visitors");
    const ipKey = `ip:${ipHash}`;
    const totalKey = "stats:total_unique";

    const existingRecord = await store.get(ipKey, { type: "json" }).catch(() => null);
    let total = Number((await store.get(totalKey)) || 0);

    let visitorNumber = existingRecord?.visitorNumber || 0;
    let isNew = false;

    if (!existingRecord) {
      total += 1;
      visitorNumber = total;
      isNew = true;
      await Promise.all([
        store.set(totalKey, String(total)),
        store.setJSON(ipKey, {
          visitorNumber,
          firstSeen: new Date().toISOString(),
        }),
      ]);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        uniqueVisitors: total,
        visitorNumber,
        isNew,
      }),
      { status: 200, headers }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Counter temporarily unavailable",
      }),
      { status: 500, headers }
    );
  }
};
