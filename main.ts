// boost-x-daily-20261201-0600 — entry-list validator (rewritten after the start).
//
// Node 22+, standard library only, no network access.
// Reads POSTS.json next to this file and checks the entry list:
//   - 1 to 4 entries
//   - every entry is a public X status link
//     (https://x.com/<handle>/status/<digits>, twitter.com also accepted,
//      optional trailing slash)
//   - all entries come from the same account and are distinct posts
// Writes a validation report to $MAKEFUN_OUTPUT_DIR (default ./out).
// Exit 0 when the list is valid, 1 otherwise.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const COMPETITION = "boost-x-daily-20261201-0600";
const MIN_POSTS = 1;
const MAX_POSTS = 4;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const postsPath = join(scriptDir, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out");
const reportPath = join(outputDir, "validation.json");

interface Report {
  competition: string;
  posts: string[];
  count: number;
  valid: boolean;
  errors: string[];
}

/**
 * Parse a raw entry and return its canonical form
 * (https://x.com/<handle>/status/<id>), or null when it is not a
 * well-formed X status link. Canonicalisation also makes duplicate
 * detection immune to host (x.com vs twitter.com), www prefix,
 * trailing slash and letter case in the host.
 */
function canonicalStatusLink(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const text = raw.trim();
  if (text === "") return null;

  let url: URL;
  try {
    url = new URL(text);
  } catch {
    return null;
  }

  if (url.protocol !== "https:") return null;
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (host !== "x.com" && host !== "twitter.com") return null;
  // No query string or fragment: a bare status link only.
  if (url.search !== "" || url.hash !== "") return null;

  const segments = url.pathname.split("/").filter((s) => s !== "");
  if (segments.length !== 3) return null;
  const [handle, kind, statusId] = segments;
  if (kind !== "status") return null;
  if (!/^\d+$/.test(statusId)) return null;

  return `https://x.com/${handle}/status/${statusId}`;
}

/** Validate the parsed POSTS.json value; returns the report fields. */
function validateEntries(value: unknown): { posts: string[]; errors: string[] } {
  const errors: string[] = [];
  const posts: string[] = [];

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { posts, errors: ['POSTS.json must be an object like {"posts": [...]}.'] };
  }
  const rawPosts = (value as { posts?: unknown }).posts;
  if (!Array.isArray(rawPosts)) {
    return { posts, errors: ['POSTS.json must contain a "posts" array.'] };
  }
  if (rawPosts.length < MIN_POSTS || rawPosts.length > MAX_POSTS) {
    errors.push(`expected ${MIN_POSTS}-${MAX_POSTS} posts, got ${rawPosts.length}.`);
  }

  const seen = new Set<string>();
  let account: string | null = null;
  rawPosts.forEach((entry, index) => {
    const label = `posts[${index}]`;
    if (typeof entry !== "string" || entry.trim() === "") {
      errors.push(`${label} is empty — fill in every post's link before submitting.`);
      return;
    }
    const link = canonicalStatusLink(entry);
    if (link === null) {
      errors.push(`${label} is not an X status link: ${entry}`);
      return;
    }
    const handle = link.split("/")[3];
    if (account === null) {
      account = handle;
    } else if (handle !== account) {
      errors.push(`${label} is from @${handle}, but the other posts are from @${account} — all posts must come from one account.`);
    }
    if (seen.has(link)) {
      errors.push(`${label} is a duplicate of an earlier post: ${link}`);
      return;
    }
    seen.add(link);
    posts.push(link);
  });

  return { posts, errors };
}

function main(): number {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(postsPath, "utf8"));
  } catch (err) {
    const reason =
      err instanceof Error && "code" in err && (err as NodeJS.ErrnoException).code === "ENOENT"
        ? "POSTS.json not found next to main.ts."
        : "POSTS.json is not valid JSON.";
    return finish({ posts: [], errors: [reason] });
  }

  return finish(validateEntries(parsed));
}

/** Write the report (valid or not), print the outcome, return the exit code. */
function finish(result: { posts: string[]; errors: string[] }): number {
  const valid = result.errors.length === 0;
  const report: Report = {
    competition: COMPETITION,
    posts: result.posts,
    count: result.posts.length,
    valid,
    errors: result.errors,
  };

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n");

  if (valid) {
    console.log(`OK: ${report.count} post(s) in POSTS.json, all distinct X status links from one account.`);
    for (const post of report.posts) console.log(`  - ${post}`);
  } else {
    for (const error of result.errors) console.error(`INVALID: ${error}`);
  }
  console.log(`Report written to ${reportPath}`);
  return valid ? 0 : 1;
}

process.exitCode = main();
