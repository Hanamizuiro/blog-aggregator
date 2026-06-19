import { readConfig, setUser } from "../config.js";
import {
  createUser,
  getUser,
  deleteAllUsers,
  getUsers,
} from "../lib/db/quaries/users.js";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const userName = args[0];
  const existingUser = await getUser(userName);
  if (!existingUser) {
    throw new Error(`User ${userName} not found`);
  }

  setUser(existingUser.name);
  console.log("User switched successfully!");
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length != 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const userName = args[0];
  const user = await createUser(userName);
  if (!user) {
    throw new Error(`User ${userName} not found`);
  }

  setUser(user.name);
  console.log("User created successfully!");
}

export async function handlerDeleteAllUsers() {
  await deleteAllUsers();
  console.log("All users deleted successfully!");
}

export async function handlerGetUsers() {
  const users = await getUsers();
  const config = readConfig();

  console.log("Users:");
  users.forEach((user) => {
    const isCurrent = user.name === config.currentUserName;
    console.log(`* ${user.name}${isCurrent ? " (current)" : ""}`);
  });
}
