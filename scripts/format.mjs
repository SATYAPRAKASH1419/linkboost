#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const isCheck = process.argv.includes("--check");
const prettierBin = resolve(
  process.cwd(),
  "node_modules/prettier/bin/prettier.cjs",
);

const args = [
  prettierBin,
  isCheck ? "--check" : "--write",
  "--ignore-unknown",
  ".",
];

try {
  execFileSync(process.execPath, args, { stdio: "inherit" });
} catch (error) {
  process.exit(error.status ?? 1);
}
