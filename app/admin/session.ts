import "server-only";
import { getIronSession } from "iron-session";
import { cookies, headers } from "next/headers";
import { adminHost } from "@/site.mjs";
import { notFound } from "next/navigation";
import { configured } from "@/lib/articles";

export function ready() {
  return (
    configured() &&
    /^[a-f0-9]{64}$/.test(process.env.ADMIN_KEY_HASH ?? "") &&
    (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32
  );
}

export async function adminPath() {
  const host = (await headers()).get("host")?.split(":")[0].toLowerCase();
  if (host === adminHost) return "/";
  if (process.env.VERCEL_ENV === "production") notFound();
  return "/admin";
}

export async function session() {
  const path = await adminPath();
  if (!ready()) throw Error("Admin sozlanmagan");
  return getIronSession<{ owner?: boolean }>(await cookies(), {
    password: process.env.ADMIN_SESSION_SECRET!,
    cookieName: path === "/" ? "__Host-portfolio_session" : "portfolio_session",
    ttl: 4 * 60 * 60,
    cookieOptions: {
      path,
      httpOnly: true,
      secure: path === "/" || process.env.NODE_ENV === "production",
      sameSite: "strict",
    },
  });
}
