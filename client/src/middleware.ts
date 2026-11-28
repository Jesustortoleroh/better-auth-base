import { defineMiddleware } from "astro:middleware";

type SessionPayload = {
  user: Record<string, unknown>;
  session: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSessionPayload(value: unknown): value is SessionPayload {
  return isRecord(value) && isRecord(value.user) && isRecord(value.session);
}

const backendBaseURL = (
  import.meta.env.PUBLIC_BACKEND_URL || "http://localhost:3000"
)
  .replace(/\/api\/?$/, "")
  .replace(/\/$/, "");

export const onRequest = defineMiddleware(async (context, next) => {
  const cookie = context.request.headers.get("cookie");

  if (cookie) {
    const response = await fetch(
      `${backendBaseURL}/api/auth/get-session`,
      { headers: { cookie } }
    );

    if (!response.ok) {
      throw new Error(`Session lookup failed with HTTP ${response.status}`);
    }

    const payload: unknown = await response.json();
    if (isSessionPayload(payload)) {
      context.locals.user = payload.user;
      context.locals.session = payload.session;
    }
  }

  const isDashboardPage =
    context.url.pathname === "/dashboard" ||
    context.url.pathname.startsWith("/dashboard/");

  if (isDashboardPage && !context.locals.session) {
    return context.redirect("/login");
  }

  return next();
});
