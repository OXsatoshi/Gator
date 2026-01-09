import { readConfig, setUser } from "../config";
import {
  clearUsers,
  createUser,
  getAllUsres,
  getUserByName,
} from "src/db/queries/users";
export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }
  const userName = args[0];
  const user = await getUserByName(userName);
  if (!user) {
    throw new Error(`user ${userName} doesnt exist please register first`);
  }
  setUser(userName);
  console.log("User switched successfully!");
}
export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }
  const userName = args[0];
  const user = await getUserByName(userName);
  if (user) {
    const errorMessage = `${user.name} already exist`;
    throw new Error(errorMessage);
  }
  const name = await createUser(userName);
  setUser(userName);
  console.log(`User ${name.name} was created successfully`);
}
export async function hanlderResetDb(cmdName: string, ...args: string[]) {
  await clearUsers();
}
export async function handlerGetAllUsers(cmdName: string, ...args: string[]) {
  const allUsers = await getAllUsres();
  const currentUser = readConfig().currentUserName;
  for (const user of allUsers) {
    if (user === currentUser) {
      console.log(` * ${user} (current)`);
    } else {
      console.log(` * ${user}`);
    }
  }
}

