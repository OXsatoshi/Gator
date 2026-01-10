import type { CommandHandler, UserCommandHandler } from "src/commands/commands";
import { readConfig } from "src/config";
import { getUserByName } from "src/db/queries/users";
type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;
export function middlewareLoggedIn(
  handler: UserCommandHandler,
): CommandHandler {
  return async (cmdName: string, ...args: string[]) => {
    const config = readConfig();
    const userName = config.currentUserName;

    // 1. Check if a username exists in the local config
    if (!userName) {
      throw new Error("No user logged in. Please login first.");
    }

    // 2. Fetch the user from the database
    const user = await getUserByName(userName);

    // 3. Check if the user exists in the database
    if (!user) {
      throw new Error(`User "${userName}" not found in the database.`);
    }

    // 4. Execute the handler with the authenticated user
    return await handler(cmdName, user, ...args);
  };
}
