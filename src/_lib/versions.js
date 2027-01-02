// AtlasLatino over time, for the line chart on /stats/.
//
// A "version" is a day on which the number of people, research entries or
// events on the main branch changed. Nobody maintains this list: it is
// read from git at build time, so merging content is all it takes for a
// new version to appear.
//
// --first-parent follows main itself, so a pull request counts once, on
// the day it was merged, rather than once per commit inside it.
//
// This needs the full git history. CI checkouts are shallow by default,
// which is why both workflows set `fetch-depth: 0`. Without the history
// (a shallow clone, or a source download with no .git) this returns an
// empty list and the page leaves the section out: no timeline is better
// than a wrong one.

import { execFileSync } from "node:child_process";

const COLLECTIONS = ["people", "research", "events"];
const CONTENT_FILE = /^src\/content\/(people|research|events)\/[^/]+\.md$/;

export function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });
}

function countsAt(commit) {
  const counts = { people: 0, research: 0, events: 0 };
  // -z: otherwise git quotes file names that contain non-ASCII characters.
  for (const file of git("ls-tree", "-r", "-z", "--name-only", commit, "src/content/").split("\0")) {
    const match = CONTENT_FILE.exec(file);
    if (match) counts[match[1]] += 1;
  }
  return counts;
}

/**
 * @returns {{ date: string, people: object, research: object, events: object }[]}
 *   oldest first; each collection is { total, change }, where change is
 *   the difference from the version before it.
 */
export function loadVersions() {
  let snapshots;
  try {
    if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
      console.warn("[stats] Shallow git clone: leaving out the version timeline.");
      return [];
    }

    // Oldest first, so the last commit of each day overwrites earlier ones.
    const lastCommitOfDay = new Map();
    const log = git("log", "--first-parent", "--reverse", "--format=%H %cs", "HEAD", "--", "src/content/");
    for (const line of log.split("\n").filter(Boolean)) {
      const [commit, date] = line.split(" ");
      lastCommitOfDay.set(date, commit);
    }
    snapshots = [...lastCommitOfDay].map(([date, commit]) => ({ date, counts: countsAt(commit) }));
  } catch {
    console.warn("[stats] Could not read git history: leaving out the version timeline.");
    return [];
  }

  const versions = [];
  let previous = { people: 0, research: 0, events: 0 };
  for (const { date, counts } of snapshots) {
    // Days that only edited existing entries are not a new version.
    if (COLLECTIONS.every((name) => counts[name] === previous[name])) continue;
    const version = { date };
    for (const name of COLLECTIONS) {
      version[name] = { total: counts[name], change: counts[name] - previous[name] };
    }
    versions.push(version);
    previous = counts;
  }

  return versions;
}

const LABELS = { people: "People", research: "Research", events: "Events" };
const MAX_DATE_LABELS = 5;
const MIN_LABEL_GAP = 13; // percent of the chart's height, two lines of text on a phone

const round = (n) => Math.round(n * 100) / 100;

// Round gridline values, at most five above zero: 0, 50, 100, 150, 200.
function axisTicks(max) {
  const magnitude = 10 ** Math.floor(Math.log10(max / 5 || 1));
  const step = Math.max(1, [1, 2, 5, 10].map((n) => n * magnitude).find((n) => n * 5 >= max));
  const ticks = [];
  for (let value = 0; value < max + step; value += step) ticks.push(value);
  return ticks;
}

const shortDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

/**
 * Geometry for the chart. Every position is a percentage of the plot
 * area, so the template needs no arithmetic and the chart stays the same
 * size however many versions there are. Versions are evenly spaced: one
 * step along the chart is one version, not one day.
 */
export function chartVersions(versions) {
  if (!versions.length) return null;
  const last = versions.length - 1;
  const ticks = axisTicks(Math.max(...versions.flatMap((v) => COLLECTIONS.map((name) => v[name].total)), 1));
  const top = ticks[ticks.length - 1];
  const x = (i) => (last === 0 ? 100 : round((i / last) * 100));
  const y = (total) => round(100 - (total / top) * 100);

  const lines = COLLECTIONS.map((name) => ({
    name,
    label: LABELS[name],
    total: versions[last][name].total,
    points: versions.map((v, i) => `${x(i)},${y(v[name].total)}`).join(" "),
    endY: y(versions[last][name].total),
  }));

  // The names at the line ends must not overlap when two totals are close.
  // Stack from the bottom up, so a label is only ever pushed upwards.
  let limit = Infinity;
  for (const line of [...lines].sort((a, b) => b.endY - a.endY)) {
    line.labelY = round(Math.min(line.endY, limit));
    limit = line.labelY - MIN_LABEL_GAP;
  }

  const labelCount = Math.min(versions.length, MAX_DATE_LABELS);
  const dates = Array.from({ length: labelCount }, (_, n) => {
    const i = labelCount === 1 ? last : Math.round((n * last) / (labelCount - 1));
    return { x: x(i), label: shortDate(versions[i].date) };
  });

  return {
    lines,
    dates,
    ticks: ticks.map((value) => ({ value, y: y(value) })),
    versions: versions.map((v, i) => ({
      date: v.date,
      x: x(i),
      counts: COLLECTIONS.map((name) => ({ ...v[name], y: y(v[name].total) })),
    })),
  };
}
