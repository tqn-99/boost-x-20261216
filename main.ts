// Boost-X Daily 20261216 entry for make.fun
// Prints the four quote post URLs recorded in POSTS.json.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error("POSTS.json must contain exactly four post URLs");
}

for (const url of data.posts) {
  if (!url.startsWith("https://x.com/Anusahaa/status/")) {
    throw new Error(`Unexpected post URL: ${url}`);
  }
}

const output = { posts: data.posts };
console.log(JSON.stringify(output, null, 2));
