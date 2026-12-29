/**
 * Real-Time IP-Geolocated News Feed (Netlify Functions v2 + Netlify Edge context.geo)
 * - Automatically detects visitor's city & country from their real IP via Netlify Edge `context.geo`
 * - Fetches live Google News RSS localized to the visitor's location (or Tech / World topics)
 * - Zero API keys, 100% real headlines, 5-minute edge cache
 */
const decodeXml = (str) =>
  String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<[^>]+>/g, "")
    .trim();

const parseRssItems = (xml, limit = 8) => {
  const items = [];
  const regex = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = regex.exec(xml)) !== null && items.length < limit) {
    const block = m[1];
    const titleRaw = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "";
    const linkRaw = (block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "";
    const sourceRaw = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || "";
    const pubRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "";

    let title = decodeXml(titleRaw);
    const source = decodeXml(sourceRaw);
    if (source && title.endsWith(` - ${source}`)) {
      title = title.slice(0, -(` - ${source}`.length)).trim();
    }
    const link = decodeXml(linkRaw);
    if (title && link) {
      items.push({ title, source: source || "Live News", link, pubDate: decodeXml(pubRaw) });
    }
  }
  return items;
};

export default async (request, context) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "public, max-age=300",
  };

  try {
    const url = new URL(request.url);
    const topic = (url.searchParams.get("topic") || "local").toLowerCase();

    const geo = context?.geo || {};
    const cc = (geo.country?.code || "PH").toUpperCase();
    const countryName = geo.country?.name || "Philippines";
    const city = geo.city || (cc === "PH" ? "Cebu" : countryName);
    const locationLabel = geo.city ? `${geo.city}, ${cc}` : `${countryName} (${cc})`;

    let rssUrl = "";
    if (topic === "tech") {
      rssUrl = `https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en&gl=${cc}&ceid=${cc}:en`;
    } else if (topic === "world") {
      rssUrl = `https://news.google.com/rss/headlines/section/topic/WORLD?hl=en&gl=${cc}&ceid=${cc}:en`;
    } else {
      // Local news tailored directly to visitor's detected city & country
      const q = encodeURIComponent(geo.city ? `${geo.city} ${countryName}` : countryName);
      rssUrl = `https://news.google.com/rss/search?q=${q}&hl=en&gl=${cc}&ceid=${cc}:en`;
    }

    const res = await fetch(rssUrl, {
      headers: { "User-Agent": "YETO-OS-NewsTicker/1.0 (+https://yetoaberasturi.com)" },
    });
    if (!res.ok) throw new Error(`RSS HTTP ${res.status}`);
    const xml = await res.text();
    let headlines = parseRssItems(xml, 8);

    // Fallback to country top headlines if city search returned very few results
    if (headlines.length < 3 && topic === "local") {
      const fb = await fetch(`https://news.google.com/rss?hl=en&gl=${cc}&ceid=${cc}:en`);
      if (fb.ok) headlines = parseRssItems(await fb.text(), 8);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        topic,
        location: { city, countryCode: cc, countryName, label: locationLabel },
        headlines,
        updatedAt: new Date().toISOString(),
      }),
      { status: 200, headers }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: "Live news temporarily unavailable" }),
      { status: 500, headers }
    );
  }
};
