---
title: Search
parent: Widgets
nav_order: 10
---

# Search

The Search widget is a search bar that searches the engine you choose. You can add shortcuts, called bangs, to search other sites straight from the bar.

## Search engine

`search_engine` is `google` by default. You can also use `duckduckgo`, `bing`, `perplexity`, `kagi` or `startpage`.

## Behavior

The bar shows "Type here to search…" while it is empty. Change it with `placeholder`.

Results open in the tab of your dashboard. Set `new_tab` to `true` to open them in a new tab. Set `autofocus` to `true` to focus the bar when the dashboard loads, so you can type right away.

## Bangs

A bang sends your search to another site instead of the engine. To use one, type its shortcut, then a space and what you are looking for, like `!yt cats`. A bang is also recognized when you type only its shortcut.

`bangs` is a list. Every bang needs a `shortcut`, a `title` and a `url`.

The `shortcut` is what you type, like `!yt`. It can't have spaces, and every bang needs its own shortcut.

The `url` must start with `http://` or `https://`, and have `{QUERY}` where the search goes, like `https://en.wikipedia.org/w/index.php?search={QUERY}`.
