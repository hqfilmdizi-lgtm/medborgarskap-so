import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "src", "data");
const files = [
  "chapters.ts",
  "question-bank.ts",
  "question-bank-2.ts",
  "question-bank-3.ts",
];

const texts = [];
const slugRe = /build\("(\w+)"/;
const rowRe = /^\s*\["([^"]+)",\s*"([^"]+)"/;
const qRe = /q\("([^"]+)",\s*"([^"]+)",\s*"([^"]+)"/;

for (const file of files) {
  const lines = readFileSync(join(root, file), "utf8").split("\n");
  let slug = null;
  for (const line of lines) {
    const slugMatch = line.match(slugRe);
    if (slugMatch) slug = slugMatch[1];
    const qMatch = line.match(qRe);
    if (qMatch) texts.push({ file, slug: qMatch[1], text: qMatch[3] });
    const rowMatch = line.match(rowRe);
    if (rowMatch && slug) texts.push({ file, slug, text: rowMatch[2] });
  }
}

const seen = new Map();
const duplicates = [];

for (const item of texts) {
  const prev = seen.get(item.text);
  if (prev) duplicates.push({ text: item.text, first: prev, second: item });
  else seen.set(item.text, item);
}

if (duplicates.length > 0) {
  console.error(`Found ${duplicates.length} duplicate question text(s):`);
  for (const dup of duplicates.slice(0, 20)) {
    console.error(`- "${dup.text}"`);
    console.error(`  ${dup.first.file} (${dup.first.slug})`);
    console.error(`  ${dup.second.file} (${dup.second.slug})`);
  }
  process.exit(1);
}

console.log(`OK: ${texts.length} questions, all unique.`);
