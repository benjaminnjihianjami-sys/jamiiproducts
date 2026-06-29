import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "localhost";

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isCheckoutRoute = createRouteMatcher([
  "/checkout(.*)",
  "/course/:slug/learn(.*)",
  "/course/my-courses(.*)",
]);

function stripPort(host: string) {
  return host.split(":")[0];
}

// Map a host header to the route-group prefix we want to rewrite to.
// Returns null when no rewrite is needed (use path-based routing as-is).
function subdomainPrefix(host: string): string | null {
  const bare = stripPort(host);

  // In dev, localhost subdomains work (e.g. shop.localhost) — support them.
  // Strip trailing ".localhost" or the configured root domain.
  let sub: string | null = null;
  if (bare === "localhost" || bare === ROOT_DOMAIN) return null;
  if (bare.endsWith(".localhost")) sub = bare.slice(0, -".localhost".length);
  else if (bare.endsWith("." + ROOT_DOMAIN)) sub = bare.slice(0, -("." + ROOT_DOMAIN).length);

  if (!sub) return null;
  switch (sub) {
    case "shop":
      return "/shop";
    case "course":
      return "/course";
    case "admin":
      return "/admin";
    default:
      return null; // unknown subdomain → marketing
  }
}

export default clerkMiddleware(async (auth, req) => {
  const host = req.headers.get("host") ?? "";
  const url = req.nextUrl.clone();
  const prefix = subdomainPrefix(host);

  // Rewrite subdomain traffic to the matching route-group path
  // (pages live at /shop/..., /course/..., /admin/... inside the app).
  if (prefix && !url.pathname.startsWith(prefix)) {
    url.pathname = prefix + (url.pathname === "/" ? "" : url.pathname);
    // Auth gate before rewrite so Clerk redirects preserve the subdomain
    if (prefix === "/admin" || isCheckoutRoute(req)) {
      await auth.protect({ unauthenticatedUrl: new URL("/login", req.url).toString() });
    }
    return NextResponse.rewrite(url);
  }

  // Path-based routing (local dev without subdomain hosts file)
  if (isAdminRoute(req) || isCheckoutRoute(req)) {
    await auth.protect({ unauthenticatedUrl: new URL("/login", req.url).toString() });
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next internals and static files, but always run on API routes
    "/((?!_next|.*\\..*).*)",
    "/(api|trpc)(.*)",
  ],
};
