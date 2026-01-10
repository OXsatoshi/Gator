import type { Feed, User } from "src/db/schema";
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
