import type { Post } from "@/content";
import type { JSONContent } from "@tiptap/core";

export const maxStoryBytes = 850_000;

export function safeHref(url: unknown): url is string {
  return (
    typeof url === "string" && /^https?:\/\//i.test(url) && URL.canParse(url)
  );
}

export function safeImage(src: unknown): src is string {
  return (
    typeof src === "string" &&
    /^data:image\/(webp|jpeg|png);base64,[\w+/]+=*$/.test(src)
  );
}

export function storyContent(post?: Post): JSONContent {
  if (post?.format === "rich") return JSON.parse(post.body);
  return {
    type: "doc",
    content: (post?.body ?? "").split(/\n\s*\n/).map((paragraph) => ({
      type: "paragraph",
      content: paragraph
        .split("\n")
        .flatMap((text, index) => [
          ...(index ? [{ type: "hardBreak" }] : []),
          ...(text ? [{ type: "text", text }] : []),
        ]),
    })),
  };
}

export function excerpt(text: string) {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > 180
    ? clean.slice(0, 180).replace(/\s+\S*$/, "") + "…"
    : clean;
}
