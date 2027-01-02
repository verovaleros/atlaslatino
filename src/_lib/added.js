// When each research entry was added to AtlasLatino, read from git at
// build time so contributors don't have to write it down. An entry counts
// as added when it reached main, i.e. when its pull request was merged.
//
// Needs the full git history, like versions.js. Without it this returns
// null, and the "recently added" feed is left out.

import { git } from "./versions.js";

const slugOf = (file) => /^src\/content\/research\/([^/]+)\.md$/.exec(file)?.[1];

/** @returns {Map<string, string> | null} slug -> ISO date and time */
export function loadAddedDates() {
  let log;
  try {
    if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
      console.warn("[feeds] Shallow git clone: leaving out the recently added feed.");
      return null;
    }
    // -m with --first-parent lists what each merge brought into main.
    // -M reports a renamed file as a rename, so it isn't taken for a new one.
    log = git(
      "-c", "core.quotePath=false",
      "log", "--first-parent", "-m", "-M", "--reverse",
      "--name-status", "--format=@%cI", "HEAD", "--", "src/content/research/"
    );
  } catch {
    console.warn("[feeds] Could not read git history: leaving out the recently added feed.");
    return null;
  }

  const added = new Map();
  let date;
  for (const line of log.split("\n").filter(Boolean)) {
    if (line.startsWith("@")) {
      date = line.slice(1);
      continue;
    }
    const [status, from, to] = line.split("\t");
    const slug = slugOf(to ?? from);
    // An entry that was removed and later restored keeps its first date.
    if (!slug || added.has(slug)) continue;
    if (status === "A") added.set(slug, date);
    if (status.startsWith("R")) added.set(slug, added.get(slugOf(from)) ?? date);
  }
  return added;
}
