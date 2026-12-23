---
title: Weather
parent: Widgets
nav_order: 12
---

# Weather

The Weather widget shows how the weather is in a city now, and how the temperature changes over the day. The data comes from [Open-Meteo](https://open-meteo.com/).

## Location

`location` is the only setting you must give. Write the name of the city and its country, like `Cairo, Egypt`. The widget uses the first place it finds, and tells you if there is none. A country can also be written as `US`, `USA` or `UK`. You can use the [geocoding search of Open-Meteo](https://open-meteo.com/en/docs/geocoding-api) to see which place a name gives.

Cities that share a name can be told apart by writing the state, or any other administrative area, as the second part, like `Greenville, North Carolina, United States`.

## Units and hours

The temperature is in celsius. Set `units` to `imperial` to see fahrenheit. The hours of the day are in 12-hour format. Set `hour_format` to `24h` to see them in 24-hour format.

## Location name

Set `hide_location` to `true` to hide the name of the location.

The name shows the city and the country, like `Greenville, United States`. Set `show_area_name` to `true` to also show the state or administrative area, like `Greenville, North Carolina, United States`.

## How it looks

Below the current temperature, what it feels like and the condition of the sky, there are 12 bars. Each bar is an interval of 2 hours, and its height is the temperature in it, scaled between the lowest and the highest of the day.

The bar of the current time is highlighted. The bars between sunrise and sunset have a background that shows the daylight. A dot on a bar means a high chance of rain in that interval, 75% or more. You can hover over a bar to see the exact temperature and time.

The forecast is kept for 1 hour.
