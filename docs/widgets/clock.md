---
title: Clock
parent: Widgets
nav_order: 3
---

# Clock

The Clock widget shows the current time and date. It can also show the time in other timezones, and how far each of them is from your own.

## Hour format

`hour_format` is either `12h` or `24h`. It is `12h` unless you change it.

## Other timezones

`timezones` is a list of other places to show the time in. Every entry needs a `timezone` and a `label`.

The `timezone` is an identifier like `Europe/London` or `America/New_York`. You can find the full list of identifiers [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).

The `label` is the name shown for the timezone, such as "Home", "Work" or the name of a city.
