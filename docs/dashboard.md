---
title: Dashboard
nav_order: 1
permalink: /docs/
---

# Dashboard

## Pages

A dashboard has one or more pages, each with its own layout and its own widgets. Add as many pages as you need, for example one for work and one for home, and put them in the order you like.

## Layouts

The layout of a page decides how many columns it has and how wide each one is. A column is either `small` or `full`. These are the layouts you can pick from:

- Centered with sidebars: `small`, `full`, `small`
- Sidebar on the left: `small`, `full`
- Sidebar on the right: `full`, `small`
- Two equal columns: `full`, `full`
- One column: `full`

A page has at most three columns. Not every widget is designed to fit every column size. Some widgets have a `style` setting that helps with this, like the [YouTube]({{ '/docs/widgets/youtube/' | relative_url }}) widget.

## Widgets

You add widgets to the columns of a page. Each widget has a type, and the type decides what the widget shows and what you can set. See the [widgets]({{ '/docs/widgets/' | relative_url }}) for all of them.

You can drag a widget to another column or to another position in its column, and you can remove it at any time.

### Pinned widgets

A pinned widget is shown above the columns of the page, not inside them. Use it for a widget you want to see first, like a search bar. Pinned widgets are shown in the order of the columns they were in, and then in the order they had in them.

### Titles

Every widget has a title, which is shown above it. If you leave it blank, the widget uses its own title, for example "Weather". The [HTML]({{ '/docs/widgets/html/' | relative_url }}) widget has no title unless you set one.

## Custom CSS

Themes set the colors of your dashboard. To change more than that, write your own [custom CSS]({{ '/docs/custom-css/' | relative_url }}).

## Fetched data

Some widgets show data that comes from outside of Nuggit, like the forecast of a city or the latest videos of a channel. Nuggit fetches this data for you and keeps it for a while, so your dashboard loads fast and the services are not asked again and again. For most widgets it is kept for 1 hour. The exceptions are:

- [Daily verse]({{ '/docs/widgets/daily-verse/' | relative_url }}): 1 day.
- [HTML]({{ '/docs/widgets/html/' | relative_url }}): up to you, 15 minutes by default.
- [Monitor]({{ '/docs/widgets/monitor/' | relative_url }}): 5 minutes.
- [Twitch channels]({{ '/docs/widgets/twitch-channels/' | relative_url }}): 10 minutes.

If part of the data can't be fetched, for example one of your feeds is down, the widget shows the rest.
