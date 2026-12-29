// Prints the slugs of blog posts whose `published` date is the given day (default: today, UTC).
// Used by .github/workflows/scheduled-publish.yml to decide whether to rebuild the site.
import { readFileSync, readdirSync } from "node:fs";

const day = process.argv[2] || new Date().toISOString().slice(0, 10);
const due = [];
for (const f of readdirSync("content").filter((n) => /^blog.*\.ts$/.test(n))) {
  const src = readFileSync(`content/${f}`, "utf8");
  for (const m of src.matchAll(/slug: "([^"]+)",[\s\S]*?published: "(\d{4}-\d{2}-\d{2})"/g)) {
    if (m[2] === day) due.push(m[1]);
  }
}
console.log(due.join(" "));
