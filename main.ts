/**
 * boost-x-daily-20261219
 * Daily list of X posts to share manually. See POSTS.json.
 */
export const DATE = "2026-12-19";

export const POSTS: readonly string[] = [
  "https://x.com/doremifafa8/status/2134551597774688634",
  "https://x.com/doremifafa8/status/2134551769032331440",
  "https://x.com/doremifafa8/status/2134551907851186390",
  "https://x.com/doremifafa8/status/2134552052537983357",
];

export function listPosts(): string[] {
  return [...POSTS];
}

if (import.meta.main) {
  console.log(`Boost X daily ${DATE}`);
  for (const url of listPosts()) console.log(url);
}
