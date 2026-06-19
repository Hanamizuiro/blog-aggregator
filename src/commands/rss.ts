import { fetchFeed } from "../lib/rss/fetch.js";
import { getUser } from "../lib/db/quaries/users.js";
import { createFeed, getFeedsWithUsers, printFeed } from "../lib/db/quaries/feeds.js";
import { readConfig, setUser } from "../config.js";

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
  if (args.length < 2) throw new Error(`Usage: ${cmdName} <url>`);
  const [name, url] = args;

  const config = readConfig();
  if (!config.currentUserName) throw new Error(`Usage: ${cmdName} <url>`);

  const user = await getUser(config.currentUserName);
  if (!user) throw new Error("User not found.");

  const feed = await createFeed(name, url, user.id);
  printFeed(feed, user);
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
};
