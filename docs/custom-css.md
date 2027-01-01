---
title: Custom CSS
nav_order: 5
---

# Custom CSS

Themes set the colors of your dashboard. With custom CSS you can change everything else, on all pages, one page or one widget.

Open the account menu, choose **Custom CSS**, write your rules and save. They are saved to your account and applied on top of your theme. You can also [ask your agent]({{ '/docs/mcp/' | relative_url }}) to write them.

## If something goes wrong

If your CSS hides the dashboard, press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> on a Mac). The dashboard opens without your CSS, so you can fix it.

## What you can target

| To style | Selector |
| --- | --- |
| The whole dashboard | `#nuggit_dashboard_root` |
| The header | `.dashboard-header` |
| The page tabs | `.dashboard-pages` |
| One page | `#dashboard_page_<page_id>` |
| The tab of one page | `#dashboard_page_tab_<page_id>` |
| Every column, or only the narrow or wide ones | `.dashboard-column`, `.dashboard-column-small`, `.dashboard-column-full` |
| Every widget | `.dashboard-widget` |
| Every widget of one type | `.dashboard-widget-clock` |
| One widget | `#dashboard_widget_<widget_id>` |
| The box, title and content of a widget | `.card`, `.card-header`, `.card-body` |

Replace `<page_id>` and `<widget_id>` with your own. To find them, right-click a widget or a tab, choose **Inspect**, and look for the `id`. Or [ask your agent]({{ '/docs/mcp/' | relative_url }}), which can look up the IDs for you.

## Examples

Round the corners of every widget:

```css
.dashboard-widget .card {
  --bs-card-border-radius: 1rem;
  --bs-card-inner-border-radius: 1rem;
}
```

Hide the title of the clock:

```css
.dashboard-widget-clock .card-header {
  display: none;
}
```

Make the text of one page larger:

```css
#dashboard_page_<page_id> .card-body {
  font-size: 1.125rem;
}
```

Make one widget stand out:

```css
#dashboard_widget_<widget_id> .card {
  border: 2px solid #f6ec73;
}
```
