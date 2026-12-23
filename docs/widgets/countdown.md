---
title: Countdown
parent: Widgets
nav_order: 4
---

# Countdown

The Countdown widget shows the days left until a date, with a bar that shows how much of the time to it has passed.

## Date

`date` is the day you count down to, written as `YYYY-MM-DD`. It is the only setting you must give. It can be in the past, and the widget then counts the days since that day.

## Start date

The bar starts on the day you created the widget. If you want it to start on another day, set `start_date`. It must be before `date`.

## Confetti

On the day itself, confetti drops from the widget. Set `confetti` to `false` to turn it off.

## How it looks

The number of days changes color as the day gets closer. It has the default color while there is more than a week to go, and a warning color for the last week. On the day itself the widget says "Today". After it, the widget shows the days since it, in a muted color.
