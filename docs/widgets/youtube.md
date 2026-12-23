---
title: YouTube
parent: Widgets
nav_order: 13
---

# YouTube

The YouTube widget shows the latest videos of channels and playlists, with the newest first.

You need at least one channel or one playlist.

## Channels

`channels` is a list of channel ids, like `UCsBjURrPoezykLs9EqgamOA`. To find the id of a channel, open its page and click its description. Scroll down, click "Share channel", then "Copy channel ID".

## Playlists

`playlists` is a list of playlist ids, like `PL8mG-RkN2uTw7PhlnAr4pZZz2QubIbujH`. The id is in the address of the playlist, after `list=`.

The videos of all the channels and playlists are shown together. One that can't be fetched is left out, and the others are shown. The videos are kept for 1 hour.

## Limit and shorts

`limit` is the number of videos to show, from 1 to 100. It is 25 by default. The shorts of a channel are left out. Set `include_shorts` to `true` to show them.

## Style

`style` is `horizontal-cards` by default. You can also use `grid-cards` or `vertical-list`.

## Collapsing

The widget shows 7 videos, and hides the rest behind a "Show more" button. Change `collapse_after` to show more or fewer, or leave it blank to never collapse the list.
