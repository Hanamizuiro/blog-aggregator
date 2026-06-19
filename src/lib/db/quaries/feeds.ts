import { db } from "../index.js";
import { feeds, users, type Feed, type User } from "../schema.js";
import { eq } from "drizzle-orm";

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

export async function getFeedsWithUsers() {
  return await db
    .select({
      feed: feeds,
      userName: users.name,
    })
    .from(feeds)
    .leftJoin(users, eq(feeds.userId, users.id));
}
