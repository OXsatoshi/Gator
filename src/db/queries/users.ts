import { eq, sql } from "drizzle-orm";
import { db } from "..";
import { users } from "../schema";
export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}
export async function getUserByName(name: string) {
  const [result] = await db.select().from(users).where(eq(users.name, name));
  return result;
}
export async function clearUsers() {
  await db.execute(sql`TRUNCATE TABLE ${users} RESTART IDENTITY CASCADE`);
}
export async function getAllUsres() {
  const result = await db.select().from(users);
  return result.map((item) => item.name);
}
