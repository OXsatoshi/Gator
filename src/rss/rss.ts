import { XMLParser } from "fast-xml-parser";

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

type RSSFeed = {
  title: string;
  link: string;
  description: string;
  item: RSSItem[];
};

export async function fetchFeed(url: string): Promise<RSSFeed> {
  const parser = new XMLParser({
    ignoreAttributes: false,
    trimValues: true,
  });

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "gator/0.1",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch feed: ${response.status} ${response.statusText}`,
      );
    }

    const xmlText = await response.text();
    const result = parser.parse(xmlText);

    // RSS feeds usually wrap everything in an <rss> tag
    // We navigate to the channel object safely
    const channel = result.rss?.channel || result.feed || result.channel;

    if (!channel) {
      throw new Error("Invalid RSS format: Could not find channel data.");
    }

    // Ensure 'item' is always an array (fast-xml-parser can return a single object)
    const items = Array.isArray(channel.item)
      ? channel.item
      : channel.item
        ? [channel.item]
        : [];

    return {
      title: channel.title || "No Title",
      link: channel.link || "",
      description: channel.description || "",
      item: items.map((item: any) => ({
        title: item.title || "No Title",
        link: item.link || "",
        description: item.description || "",
        pubDate: item.pubDate || item.date || "",
      })),
    };
  } catch (error) {
    console.error(`Error fetching RSS feed from ${url}:`, error);
    throw error; // Re-throw so the caller can handle the UI state
  }
}
