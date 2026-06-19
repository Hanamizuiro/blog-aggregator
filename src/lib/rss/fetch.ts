import { XMLParser } from "fast-xml-parser";
import { RSSFeed, RSSItem } from "./types.js";

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const response = await fetch(feedURL, {
    headers: { "User-Agent": "gator" },
  });
  const xmlString = await response.text();

  const parser = new XMLParser({ processEntities: false });
  const jsonObj = parser.parse(xmlString);

  const channel = jsonObj.rss?.channel;
  if (!channel) throw new Error("Invalid RSS feed: missing channel");

  const rawItems = Array.isArray(channel.item)
    ? channel.item
    : [channel.item].filter(Boolean);

  const items: RSSItem[] = rawItems
    .filter((item: any) => item.title && item.link && item.description)
    .map((item: any) => ({
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate,
    }));

  return {
    title: channel.title,
    link: channel.link,
    description: channel.description,
    items,
  };
}
