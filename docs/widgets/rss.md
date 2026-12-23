---
title: RSS
parent: Widgets
nav_order: 9
---

# RSS

The RSS widget shows the latest posts of several RSS or Atom feeds, together, with the newest first.

## Feeds

`feeds` is the list of feeds to get posts from, and you need at least one. Every feed needs a `url` that starts with `http://` or `https://`.

Posts are shown as being from the title of their feed. Set `title` on a feed to use another name.

A post that is in more than one feed is shown once. A feed that can't be fetched or read is left out, and the posts of the others are shown.

## Limit

`limit` is the number of posts to show, from 1 to 100. It is 25 by default. Each feed gives at most that many posts, so a feed that posts often can't push the others out.

## Collapsing

The widget shows 5 posts, and hides the rest behind a "Show more" button. Change `collapse_after` to show more or fewer, or leave it blank to never collapse the list.
