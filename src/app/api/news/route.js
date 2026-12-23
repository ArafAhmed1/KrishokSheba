// Fetch Google News RSS feeds without an API key and return normalized articles.
import { NextResponse } from "next/server";

const FEEDS = {
  all: "https://news.google.com/rss/search?q=agriculture+bangladesh+farming&hl=en-BD&gl=BD&ceid=BD:en",
  crops: "https://news.google.com/rss/search?q=crop+rice+wheat+farming+bangladesh&hl=en-BD&gl=BD&ceid=BD:en",
  weather: "https://news.google.com/rss/search?q=weather+flood+drought+bangladesh+farm&hl=en-BD&gl=BD&ceid=BD:en",
  policy:  "https://news.google.com/rss/search?q=bangladesh+agriculture+policy+government+DAE&hl=en-BD&gl=BD&ceid=BD:en",
  market:  "https://news.google.com/rss/search?q=bangladesh+crop+price+market+fertilizer&hl=en-BD&gl=BD&ceid=BD:en",
};

function decodeTitleText(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"');
}

function decodeDescription(value) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .slice(0, 200);
}

function extractText(node, tag) {
  const tagPattern = new RegExp(
    `<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`,
  );
  const match = node.match(tagPattern);

  return match ? (match[1] || match[2] || "").trim() : "";
}

function parseItem(block, itemIndex) {
  const title = decodeTitleText(extractText(block, "title"));
  const link =
    extractText(block, "link") ||
    block.match(/<link\/>([^<]+)/)?.[1] ||
    "";
  const pubDate = extractText(block, "pubDate");
  const description = decodeDescription(extractText(block, "description"));

  const sourceMatch = title.match(/^(.*?)\s+-\s+([^-]+)$/);
  const cleanTitle = sourceMatch ? sourceMatch[1].trim() : title;
  const source =
    extractText(block, "source") ||
    (sourceMatch ? sourceMatch[2].trim() : "News");

  if (!cleanTitle || cleanTitle.length < 10) {
    return null;
  }

  // Google News puts the publisher in <source> or at the end of the title.
  // Base64 keeps the generated article IDs tied to the source item and link.
  const id = Buffer.from(`${itemIndex}:${link}`)
    .toString("base64url")
    .slice(0, 32);

  return {
    id,
    title: cleanTitle,
    description,
    link,
    source,
    pubDate: pubDate
      ? new Date(pubDate).toISOString()
      : new Date().toISOString(),
  };
}

function parseItems(xml) {
  const itemBlocks = xml.match(/<item>([\s\S]*?)<\/item>/g) || [];

  return itemBlocks.reduce((items, block) => {
    const item = parseItem(block, items.length);
    if (item) items.push(item);
    return items;
  }, []);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const feedUrl = FEEDS[category] || FEEDS.all;

  try {
    const res = await fetch(feedUrl, {
      // Refresh the RSS feed at most every 15 minutes.
      next: { revalidate: 900 },
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; krishokSheba/1.0)",
      },
    });

    if (!res.ok) {
      throw new Error(`RSS fetch failed: ${res.status}`);
    }

    const xml = await res.text();
    const articles = parseItems(xml).slice(0, 20);

    return NextResponse.json({ success: true, articles, category });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err.message, articles: [] },
      { status: 500 },
    );
  }
}