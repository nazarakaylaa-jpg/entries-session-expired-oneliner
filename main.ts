// Your Session Has Expired: The One-Line Version That Hurts
// make.fun competition u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Writes exactly one line to /output/entry.txt — a rewrite of the
// "your session has expired, please log in again" notice, made as funny
// and as painful as possible. Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. The login screen remembers you perfectly; your password, your draft, and your afternoon do not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
