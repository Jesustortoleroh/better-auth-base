import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

import { client, getDatabase } from "./database.js";

export const auth = betterAuth({
  database: mongodbAdapter(getDatabase(), { client }),
  emailAndPassword: {
    enabled: true
  },
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET
});
