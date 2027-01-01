import { metric } from "@vercel/functions";
import { NextResponse, type NextRequest } from "next/server";
import { published } from "@/lib/articles";
import { incrementViews, readViews } from "@/lib/views";

const headers = { "Cache-Control": "private, no-store" };

export async function GET() {
  const posts = await published();
  if (!posts.length) return Response.json({}, { headers });
  const counts = await readViews();
  return Response.json(
    Object.fromEntries(posts.map(({ id }) => [id, counts[id] ?? 0])),
    { headers },
  );
}

export async function POST(request: NextRequest) {
  const id = request.headers.get("X-Article-Id");
  const site = request.headers.get("Sec-Fetch-Site");
  if (site && site !== "same-origin")
    return new Response(null, { status: 403 });
  if (!id || !/^[a-zA-Z0-9_-]{1,80}$/.test(id))
    return new Response(null, { status: 400 });

  const start = performance.now();
  let outcome = "error";
  try {
    if (!(await published()).some((post) => post.id === id)) {
      outcome = "unknown";
      return new Response(null, { status: 404 });
    }
    const cookie = "view_" + id;
    if (request.cookies.has(cookie)) {
      const views = (await readViews())[id] ?? 0;
      outcome = "repeat";
      return NextResponse.json({ views }, { headers });
    }
    const views = await incrementViews(id);
    const response = NextResponse.json({ views }, { headers });
    response.cookies.set(cookie, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/api/views",
      maxAge: 30 * 60,
    });
    outcome = "counted";
    return response;
  } finally {
    metric("blog.views", 1, { outcome });
    metric("blog.views.duration_ms", performance.now() - start, { outcome });
  }
}
