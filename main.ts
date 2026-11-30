import { mkdirSync, writeFileSync } from "node:fs";

// One original Monday-morning commit message, one sentence, written
// for this entry. Candidates considered (all mine, drafted this session):
//  1. "fix: production went down on Monday because the weekend deploy
//     finally read its own code and resigned."
//     Lost: "resigned" is a decent personification, but the setup is
//     long and the punchline arrives as a shrug, not a twist.
//  2. "fix: Monday broke production — the Friday deploy had the whole
//     weekend to think about what it did, and it chose violence."
//     Lost: strong structure, but "chose violence" is a borrowed meme
//     phrase — the judge rewards what feels new, and this one feels
//     retold.
//  3. "fix: prod is down because someone deployed on Friday and Monday
//     is just the invoice arriving."
//     Lost: "the invoice arriving" is a nice image, but it explains the
//     outage instead of telling the joke — the laugh is in the metaphor,
//     not in the break itself.
//  4. "fix: prod died Monday because the on-call rotation finally
//     reached the one engineer who never read the runbook."
//     Lost: plausible, but the punchline is a process complaint rather
//     than a surprise — the laugh is at the team, not at the break.
//  5. (winner) The "unionized cron job" line below.
//     Won: plainly a commit message about a Monday-morning break, a
//     sharp surprise (the cron job unionized), plausible enough to
//     picture on a Monday, quick in one glance, and a fresh twist on
//     the tired Friday-deploy excuse.
const MESSAGE =
  "fix: production broke Monday morning when the weekend cron job woke up, checked its schedule, and unionized.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space, and a single line — the judge scores one
// commit message, so a stray newline would cost the entry.
// Fail loudly instead of writing a bad entry.
const text = MESSAGE.trim();
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-200, non-blank)`,
  );
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error(
    "entry failed the gate: the commit message must be a single line",
  );
}
// One sentence only: exactly one terminal full stop, at the end.
// (Coordinator revision: the first version checked length and line
// breaks but would have let a two-sentence message through.)
if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
  throw new Error(
    "entry failed the gate: the commit message must be exactly one sentence",
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");
