import { eq, sql } from "drizzle-orm";
import { db } from "..";
import { feeds } from "../schema";
export async function addFeed(name: string, url: string, userId: string) {
  console.log(name, url, userId);
  const [result] = await db
    .insert(feeds)
    .values({ name: name, url: url, user_id: userId })
    .returning();
  return result;
}
