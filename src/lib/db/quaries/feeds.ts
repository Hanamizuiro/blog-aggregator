import { db } from "../index.js";
import { feeds, type Feed, type User } from "../schema.js";

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db
    .insert(feeds)
    .values({ name, url, userId })
    .returning();
  return result;
}

export function printFeed(feed: Feed, user: User) {
  console.log(`Feed Created:`);
  console.log(`* Name: ${feed.name}`);
  console.log(`* URL: ${feed.url}`);
  console.log(`* Added by: ${user.name}`);
}
