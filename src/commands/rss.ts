import { feeds, feedFollows, User } from "./../lib/db/schema.js";
import { fetchFeed } from "../lib/rss/fetch.js";
import { getUser } from "../lib/db/quaries/users.js";
import {
  createFeed,
  createFeedFollow,
  getFeedsWithUsers,
  printFeed,
  getFeedByUrl,
  deleteFeedFollow,
} from "../lib/db/quaries/feeds.js";
import { readConfig } from "../config.js";
import { eq } from "drizzle-orm";
import { db } from "../lib/db/index.js";

export async function handlerAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 2) throw new Error("Usage: addfeed <name> <url>");
  const [name, url] = args;

  // Now 'user' is available because it's passed by your middleware
  const feed = await createFeed(name, url, user.id);
  await createFeedFollow(user.id, feed.id);

  printFeed(feed, user);
  console.log(`Feed '${feed.name}' automatically followed by '${user.name}'`);
}

export async function handlerAgg() {
  const feedURL = "https://www.wagslane.dev/index.xml";
  const feed = await fetchFeed(feedURL);
  console.log(JSON.stringify(feed, null, 2));
}

export async function handlerFeeds() {
  const feedList = await getFeedsWithUsers();

  if (feedList.length === 0) {
    console.log("No feeds found.");
    return;
  }

  console.log("Feeds:");
  feedList.forEach(({ feed, userName }) => {
    console.log(`* Name: ${feed.name}`);
    console.log(`  URL: ${feed.url}`);
    console.log(`  Added by: ${userName || "Unknown"}`);
  });
}

export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 1) throw new Error("Usage: follow <url>");
  const [url] = args;

  if (!user) throw new Error("User not found.");

  const feed = await getFeedByUrl(url);
  if (!feed) throw new Error("Feed not found.");

  const [result] = await createFeedFollow(user.id, feed.id);
  console.log(
    `User '${result.userName}' is now following '${result.feedName}'`,
  );
}

export async function handlerFollowing() {
  const user = await getUser(readConfig().currentUserName);
  if (!user) throw new Error("User not found.");

  const follows = await db
    .select({ feedName: feeds.name })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, user.id));

  console.log(`Following:`);
  follows.forEach((f) => console.log(`* ${f.feedName}`));
}

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 1) throw new Error("Usage: unfollow <url>");
  const [url] = args;

  await deleteFeedFollow(user.id, url);
  console.log(`User '${user.name}' has unfollowed '${url}'`);
};
