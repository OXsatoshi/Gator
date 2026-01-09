import { readConfig } from "src/config";
import { getUserByName } from "src/db/queries/users";
import { addFeed as addFeedToDB } from "src/db/queries/rss";
import { fetchFeed } from "src/rss/rss";
import { Feed, User } from "src/db/schema";
export async function agg(cmdName: string, ...args: string[]) {
  const usrl = "https://www.wagslane.dev/index.xml";
  const rssFeed = await fetchFeed(usrl);
  console.log(rssFeed);
}
export async function addFeed(cmdName: string, ...args: string[]) {
  if (args.length !== 2) {
    throw new Error(`usage: ${cmdName} <name> <feed>`);
  }
  const [name, url] = args;
  try {
    const currentUser = await getUserByName(readConfig().currentUserName);
    const res = await addFeedToDB(name, url, currentUser.id);
    printFeed(res, currentUser);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw err;
    } else console.log("Couldnt add a feed Unkown problem");
  }
}
export function printFeed(feed: Feed, user: User) {
  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);

  console.log("-------------------------------------------");
  console.log(`FEED:    ${feed.name}`);
  console.log(`URL:     ${feed.url}`);
  console.log(`ID:      ${feed.id}`);
  console.log("-------------------------------------------");
  console.log(`AUTHOR:  ${user.name} (ID: ${user.id})`);
  console.log(`CREATED: ${formatDate(feed.createdAt)}`);
  console.log(`UPDATED: ${formatDate(feed.updatedAt)}`);
  console.log("-------------------------------------------");
}
