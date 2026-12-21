#!/usr/bin/env node
/**
 * InformationHub — report quality checker.
 *
 * Flags Korean summaries that exceed 180 characters and Korean/Chinese Hanzi
 * left in a report (URLs excluded). Warnings only by default so older reports
 * never block a build; pass --strict to exit 1 on any warning.
 *
 * Usage:
 *   node scripts/check-post-quality.mjs
 *   node scripts/check-post-quality.mjs --date 2026-12-21
 *   node scripts/check-post-quality.mjs --today
 *   node scripts/check-post-quality.mjs --date 2026-12-21 --strict
 */
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const valueOf = (flag) => {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : null;
};

function kstToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const onlyDate = valueOf("--date") || (has("--today") ? kstToday() : null);
const strict = has("--strict");
const quiet = has("--quiet");

const KO_SUMMARY_MAX = 180;
const EN_SUMMARY_MAX = 360;
const HANZI = /[\u4e00-\u9fff]/g;

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : "";
}

function summaryOf(fm) {
  const match = fm.match(/^summary:\s*(?:"([^"]*)"|'([^']*)'|(.*))$/m);
  return (match && (match[1] ?? match[2] ?? match[3]) || "").trim();
}

function dateOf(fm) {
  const match = fm.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
  return match ? match[1] : "";
}

async function scan(file, lang) {
  const text = await readFile(file, "utf8");
  const fm = frontmatter(text);
  const date = dateOf(fm);
  if (onlyDate && date !== onlyDate) return null;

  const issues = [];
  const summary = summaryOf(fm);
  const maxSummary = lang === "ko" ? KO_SUMMARY_MAX : EN_SUMMARY_MAX;
  if (summary.length > maxSummary) {
    issues.push({ level: "warn", message: `summary ${summary.length}자 (기준 ${maxSummary}자 초과)` });
  }

  const noUrls = text.replace(/https?:\/\/\S+/g, "");
  const hanzi = noUrls.match(HANZI) || [];
  if (hanzi.length && lang === "ko") {
    issues.push({ level: "warn", message: `한자/중국어 원문 ${hanzi.length}자 잔존 (URL 제외)` });
  } else if (hanzi.length) {
    issues.push({ level: "info", message: `한자/중국어 원문 ${hanzi.length}자 (URL 제외)` });
  }

  return {
    file: relative(root, file),
    date,
    summaryLength: summary.length,
    hanzi: hanzi.length,
    issues,
  };
}

const shelves = [
  { dir: join(root, "src/posts"), lang: "ko" },
  { dir: join(root, "src/en/posts"), lang: "en" },
];

let checked = 0;
let warnings = 0;
for (const { dir, lang } of shelves) {
  let names = [];
  try {
    names = (await readdir(dir)).filter((name) => name.endsWith(".md")).sort();
  } catch {
    continue;
  }
  for (const name of names) {
    const result = await scan(join(dir, name), lang);
    if (!result) continue;
    checked++;
    const fileWarnings = result.issues.filter((issue) => issue.level === "warn").length;
    warnings += fileWarnings;
    if (!result.issues.length || quiet) continue;
    console.log(`\n${result.file}${result.date ? ` (${result.date})` : ""}`);
    for (const issue of result.issues) {
      console.log(`  ${issue.level.toUpperCase()} ${issue.message}`);
    }
  }
}

if (!quiet) {
  console.log(
    `\nChecked ${checked} post(s)${onlyDate ? ` for ${onlyDate}` : ""} · ${warnings} warning(s)`,
  );
}

if (strict && warnings > 0) process.exit(1);
