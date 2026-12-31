import { createHash, randomBytes } from "node:crypto";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

const env = ".env.local";
const current = existsSync(env) ? readFileSync(env, "utf8") : "";
if (
  /^\s*(?:export\s+)?(?:BLOG_LOCAL|ADMIN_KEY_HASH|ADMIN_SESSION_SECRET)\s*=/m.test(
    current,
  )
) {
  console.log("Blog sozlamalari mavjud. .env.local o‘zgartirilmadi.");
} else {
  const key = randomBytes(24).toString("base64url");
  const digest = createHash("sha256").update(key).digest("hex");
  const secret = randomBytes(32).toString("hex");
  mkdirSync(".local-blog", { recursive: true, mode: 0o700 });
  writeFileSync(".local-blog/admin-key.txt", key + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  appendFileSync(
    env,
    `\nBLOG_LOCAL=1\nADMIN_KEY_HASH=${digest}\nADMIN_SESSION_SECRET=${secret}\n`,
    { mode: 0o600 },
  );
  console.log("Lokal admin kaliti .local-blog/admin-key.txt fayliga saqlandi.");
}
