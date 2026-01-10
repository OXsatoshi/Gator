import { and, eq, sql } from "drizzle-orm";
import { db } from "..";
import { feed_follows, feeds, users } from "../schema";
import { readConfig } from "src/config";
import { getUserByName } from "./users";
import type { User } from "../schema";
export async function addFeed(name: string, url: string, userId: string) {
  const [result] = await db
    .insert(feeds)
    .values({ name: name, url: url, user_id: userId })
    .returning();
  const feedToFollow = await createFeedFollow(userId, result.id);
  return result;
}
export async function getAllFeeds() {
  const result = await db
    .select({
      feedName: feeds.name,
      feedUrl: feeds.url,
      userName: users.name,
    })
    .from(feeds)
    .innerJoin(users, eq(feeds.user_id, users.id));
  return result;
}

export async function createFeedFollow(userId: string, feedId: string) {
  const [newFollow] = await db
    .insert(feed_follows)
    .values({
      userId,
      feedId,
    })
    .returning();

  const detailedFollow = await db
    .select({
      id: feed_follows.id,
      userId: feed_follows.userId,
      feedId: feed_follows.feedId,
      createdAt: feed_follows.createdAt,
      updatedAt: feed_follows.updatedAt,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.userId, users.id))
    .innerJoin(feeds, eq(feed_follows.feedId, feeds.id))
    .where(eq(feed_follows.id, newFollow.id))
    .limit(1);

  return detailedFollow[0];
}
export async function getFeedByUrl(url: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result;
}
export async function follow(url: string) {
  const currentUser = await getUserByName(readConfig().currentUserName);
  const feedToFollow = await getFeedByUrl(url);
  const createdFeed = await createFeedFollow(currentUser.id, feedToFollow.id);
  console.log(`${createdFeed.feedName} ${createdFeed.userName}`);
}
export async function getFeedFollowsForUser(userName: string) {
  const currentUserId = (await getUserByName(userName)).id;
  const allFeedUserFollow = await db
    .select({
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.userId, users.id))
    .innerJoin(feeds, eq(feed_follows.feedId, feeds.id))
    .where(eq(users.id, currentUserId));
  return { userName, feeds: allFeedUserFollow.map((item) => item.feedName) };
}

export async function removeFeedFollow(user: User, feedUrl: string) {
  const { id } = await getFeedByUrl(feedUrl);

  await db
    .delete(feed_follows)
    .where(and(eq(feed_follows.userId, user.id), eq(feed_follows.feedId, id)));
}
