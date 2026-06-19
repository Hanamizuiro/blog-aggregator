import { readConfig } from "../config.js";
import { getUser } from "../lib/db/quaries/users.js";
import { type User } from "../lib/db/schema.js";
import { CommandHandler } from "./commands.js";

export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;


export const middlewareLoggedIn = (
  handler: UserCommandHandler,
): CommandHandler => {
  return async (cmdName, ...args) => {
    const config = readConfig();
    if (!config.currentUserName) {
      throw new Error("No user logged in. Please login first.");
    }

    const user = await getUser(config.currentUserName);
    if (!user) {
      throw new Error("Logged-in user not found in database.");
    }

    await handler(cmdName, user, ...args);
  };
};
