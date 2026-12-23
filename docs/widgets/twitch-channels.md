---
title: Twitch channels
parent: Widgets
nav_order: 11
---

# Twitch channels

The Twitch channels widget shows a list of channels and which of them are live. For a live channel it shows what it is streaming, in which category, and how many people are watching.

## Channels

`channels` is the list of channels to show, and you need at least one. Use the login of each channel, which is the last part of its address: `giantwaffle` for `https://www.twitch.tv/giantwaffle`. A channel that is repeated is shown once.

A channel that can't be fetched is left out, and the others are shown. Whether a channel is live is kept for 10 minutes.

## Sorting

Live channels always come first. Set `sort_by` to `viewers`, which is the default, to put the live channels with the most viewers first, or to `live` to keep them in the order you gave. Channels that are not live keep the order you gave.

## Collapsing

The widget shows 5 channels, and hides the rest behind a "Show more" button. Change `collapse_after` to show more or fewer, or leave it blank to never collapse the list.
