import { printFeed } from "./utils/util";
import {
  addFeed as addFeedToDB,
  follow as followDb,
  getAllFeeds,
  getFeedFollowsForUser,
  removeFeedFollow,
} from "src/db/queries/rss";
import { fetchFeed } from "src/rss/rss";
import { User } from "src/db/schema";
export async function agg(cmdName: string, ...args: string[]) {
  const usrl = "https://www.wagslane.dev/index.xml";
  const rssFeed = await fetchFeed(usrl);
  console.log(rssFeed);
}
export async function addFeed(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 2) {
    throw new Error(`usage: ${cmdName} <name> <feed>`);
  }
  const [name, url] = args;
  try {
    const res = await addFeedToDB(name, url, user.id);
    printFeed(res, user);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw err;
    } else console.log("Couldnt add a feed Unkown problem");
  }
}
export async function feeds(cmdName: string, ...args: string[]) {
  if (args.length !== 0) {
    throw new Error(`usage: ${cmdName}`);
  }
  try {
    const result = await getAllFeeds();
    for (const item of result) {
      console.log(
        `the feed: ${item.feedName} ${item.feedUrl} createdby: ${item.userName}`,
      );
    }
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw Error;
    }
  }
}
export async function follow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName}`);
  }
  const [url] = args;
  try {
    const res = await followDb(url);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw err;
    }
  }
}
export async function following(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 0) {
    throw new Error(`usage: ${cmdName}`);
  }
  try {
    const res = await getFeedFollowsForUser(user.name);
    console.log("-------------------------------------------");
    console.log(`feeds that the user ${res.userName} follow`);
    for (const feed of res.feeds) {
      console.log(`FEED:    ${feed}`);
    }
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw Error;
    }
  }
}
export async function unfollow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <feedUrl>`);
  }
  try {
    await removeFeedFollow(user, args[0]);
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      throw Error;
    }
  }
}
