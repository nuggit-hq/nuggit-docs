---
title: Monitor
parent: Widgets
nav_order: 8
---

# Monitor

The Monitor widget shows a list of sites and whether they are reachable. It requests the address of each site, and if the site answers without an error, it is OK. The time it took to answer is shown in milliseconds.

## Sites

`sites` is the list of sites to monitor, and you need at least one. They are shown in the order you gave them. Every site needs a `title`, which is the name shown for it, and a `url`. The URL is the address that is requested to check the site, and where the title links to.

## Style

Set `style` to `compact` for a smaller list. It is `normal` by default.

## Only failing sites

Set `show_failing_only` to `true` to show only the sites that are failing. When none of them is, the widget tells you that all of them are online.

## How the status is decided

A site is OK when it answers and its status code is below 400. It is failing when it answers with a client or a server error, doesn't answer within 3 seconds, or can't be reached. Redirects are followed, up to three of them.

You can hover over the status of a site to see more, like the status code or the message of the failure. The status is kept for 5 minutes, so it doesn't change on every visit.
