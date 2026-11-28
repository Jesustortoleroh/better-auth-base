import { createAuthClient } from "better-auth/svelte";

const backendUrl = import.meta.env.PUBLIC_BACKEND_URL || "http://localhost:3000";
const baseURL = backendUrl.replace(/\/api\/?$/, "").replace(/\/$/, "");

export const authClient = createAuthClient({ baseURL });
