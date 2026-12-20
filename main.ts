// Boost X Daily entry program (Node 22, standard library only, no network).
// Validates POSTS.json ({"posts": [...]}, at most four distinct X status URLs
// from the entrant account), then copies it byte for byte to the output
// directory, which is all the bounty program has to do. The house reads
// POSTS.json from the submitted repository and the posts themselves from X;
// nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_POSTS = 4;
const ENTRANT = "doremifafa8";
const STATUS_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

const source = join(BOT_DIR, "POSTS.json");
const data: unknown = JSON.parse(readFileSync(source, "utf8"));
if (
  typeof data !== "object" ||
  data === null ||
  Array.isArray(data) ||
  !Array.isArray((data as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object of the form {"posts": [...]}');
  process.exit(1);
}
const posts = (data as { posts: unknown[] }).posts;
const problems: string[] = [];
if (posts.length === 0) problems.push("POSTS.json names no posts");
if (posts.length > MAX_POSTS) {
  problems.push(`too many posts: ${posts.length} (max ${MAX_POSTS})`);
}
const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string") {
    problems.push("every POSTS.json entry must be a string URL");
    continue;
  }
  const post = entry.trim();
  const match = STATUS_URL.exec(post);
  if (!match) {
    problems.push(`not an X status URL: ${post}`);
    continue;
  }
  if (match[1] !== ENTRANT) problems.push(`post is not from @${ENTRANT}: ${post}`);
  if (seen.has(post)) problems.push(`duplicate post: ${post}`);
  seen.add(post);
}
if (problems.length > 0) {
  for (const problem of problems) console.error("error:", problem);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, "POSTS.json"));
