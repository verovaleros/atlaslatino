// Writes one RSS file for each feed in src/_data/feeds.js.

import { SITE_URL } from "./_lib/site.js";

const xml = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const renderItem = (item) => `
    <item>
      <title>${xml(item.title)}</title>
      <link>${xml(item.link)}</link>
      <guid isPermaLink="false">${xml(item.id)}</guid>
      <pubDate>${item.published}</pubDate>
      <description>${xml(item.html)}</description>
    </item>`;

export default class {
  data() {
    return {
      pagination: { data: "feeds", size: 1, alias: "feed" },
      permalink: ({ feed }) => feed.path,
      eleventyExcludeFromCollections: true,
    };
  }

  render({ feed }) {
    return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(feed.title)}</title>
    <link>${SITE_URL}/</link>
    <description>${xml(feed.description)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}${feed.path}" rel="self" type="application/rss+xml"/>${feed.items.map(renderItem).join("")}
  </channel>
</rss>
`;
  }
}
