import {
  type CommandsRegistry,
  registerCommand,
  runCommand,
} from "./commands/commands";
import {
  unfollow,
  follow,
  following,
  addFeed,
  agg,
  feeds,
} from "./commands/rss";
import { middlewareLoggedIn } from "./middleware/logged_in_midleware";
import {
  handlerLogin,
  handlerRegister,
  hanlderResetDb,
  handlerGetAllUsers,
} from "./commands/users";
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log("usage: cli <command> [args...]");
    process.exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  const commandsRegistry: CommandsRegistry = {};

  registerCommand(commandsRegistry, "login", handlerLogin);
  registerCommand(commandsRegistry, "register", handlerRegister);
  registerCommand(commandsRegistry, "reset", hanlderResetDb);
  registerCommand(commandsRegistry, "users", handlerGetAllUsers);
  registerCommand(commandsRegistry, "agg", agg);
  registerCommand(commandsRegistry, "addfeed", middlewareLoggedIn(addFeed));
  registerCommand(commandsRegistry, "feeds", feeds);
  registerCommand(commandsRegistry, "following", middlewareLoggedIn(following));
  registerCommand(commandsRegistry, "follow", middlewareLoggedIn(follow));
  registerCommand(commandsRegistry, "unfollow", middlewareLoggedIn(unfollow));
  try {
    await runCommand(commandsRegistry, cmdName, ...cmdArgs);
    process.exit(0);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdName}: ${err.message}`);
    } else {
      console.error(`Error running command ${cmdName}: ${err}`);
    }
    process.exit(1);
  }
}

await main();
