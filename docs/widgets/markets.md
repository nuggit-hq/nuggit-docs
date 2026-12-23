---
title: Markets
parent: Widgets
nav_order: 7
---

# Markets

The Markets widget shows the prices of stocks, currencies and other markets, how much each changed since the day before, and a small chart of the last weeks. The data comes from [Yahoo Finance](https://finance.yahoo.com/).

## Markets

`markets` is the list of markets to show, and you need at least one. A market that Yahoo Finance has no price for is left out.

Every market needs a `symbol`, like `AAPL` or `BTC-USD`. You can look up the symbol you need on [Yahoo Finance](https://finance.yahoo.com/lookup/). The widget shows the name that Yahoo Finance has for the market. Set `name` to show something else.

## Sorting

The markets are shown in the order you gave them. Set `sort_by` to `change` to put the ones that went up the most first, or to `absolute_change` to put the ones that changed the most first, whether they went up or down.

## Currency

Prices are shown in the currency of the market, which is usually USD. Set `base_currency` to the three-letter code of another currency, like `EUR` or `EGP`, to see all prices in it.
