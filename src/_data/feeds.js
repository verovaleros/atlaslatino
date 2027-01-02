// The two RSS feeds. Both list research entries; only the date differs:
//   /feed.xml                when the entry was added to AtlasLatino
//   /feeds/recent-talks.xml  when the work was presented or published
//
// src/feeds.11ty.js writes the files, and base.njk links to them.
//
// Keep the default export the only one: with others beside it, Eleventy
// hands templates an object of all exports instead of the list.

import peopleData from "./people.js";
import researchData from "./research.js";
import eventsData from "./events.js";
import { TYPE_LABELS } from "./types.js";
import { loadAddedDates } from "../_lib/added.js";
import { SITE_URL } from "../_lib/site.js";

// More than the largest pull request so far (68 entries), so that
// subscribers see all of a big batch.
const MAX_ITEMS = 100;

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Noon UTC is the same calendar day everywhere in the Americas and Europe.
const noon = (isoDate) => new Date(`${isoDate}T12:00:00Z`);

const longDate = (isoDate) =>
  noon(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function () {
  const people = new Map(peopleData().map((person) => [person.slug, person.data.name]));
  const events = new Map(eventsData().map((event) => [event.slug, event.data.name]));
  const research = researchData(); // newest presentation date first
  const today = new Date().toISOString().slice(0, 10);

  function toItem({ slug, data, body }, published) {
    const names = [
      ...data.people.map((person) => people.get(person)),
      ...(data.externalPeople ?? []).map((person) => person.name),
    ].filter(Boolean);
    const event = events.get(data.event);
    const details = [TYPE_LABELS[data.type] ?? data.type, event, longDate(data.date)].filter(Boolean);
    return {
      // Readers use the id to recognise entries they already showed.
      id: `tag:atlaslatino.org,2026:research/${slug}`,
      title: names.length ? `${data.title} — ${names.join(", ")}` : data.title,
      // Entries have no page of their own: link to them on their event's
      // page or, without an event, on their first author's.
      link: `${SITE_URL}/${event ? `events/${data.event}` : `people/${data.people[0]}`}/#${slug}`,
      published: published.toUTCString(),
      html: `<p>${escapeHtml(details.join(" · "))}</p>\n${body}`,
    };
  }

  const feeds = [];

  const added = loadAddedDates();
  if (added) {
    feeds.push({
      path: "/feed.xml",
      label: "Recently added",
      title: "AtlasLatino: recently added",
      description: "Research by Latin Americans, in the order it was added to AtlasLatino.",
      items: research
        .filter((entry) => added.has(entry.slug))
        .map((entry) => ({ entry, date: new Date(added.get(entry.slug)) }))
        .sort((a, b) => b.date - a.date)
        .slice(0, MAX_ITEMS)
        .map(({ entry, date }) => toItem(entry, date)),
    });
  }

  feeds.push({
    path: "/feeds/recent-talks.xml",
    label: "Recent talks",
    title: "AtlasLatino: recent talks, trainings and papers",
    description: "Research by Latin Americans, in the order it was presented or published.",
    // Work announced for a later date appears once that date has come.
    items: research
      .filter((entry) => entry.data.date <= today)
      .slice(0, MAX_ITEMS)
      .map((entry) => toItem(entry, noon(entry.data.date))),
  });

  return feeds;
}
