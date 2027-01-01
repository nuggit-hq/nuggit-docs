---
title: MCP
nav_order: 4
permalink: /docs/mcp/
---

# MCP

Nuggit has an [MCP](https://modelcontextprotocol.io) server. It lets an AI assistant, like Claude or Codex, read and change your dashboard for you. For example, you can ask it to "add a weather widget for Paris to my home page".

It can also build a widget Nuggit doesn't have. Ask it "build me a widget for the latest releases of my repos", and it uses the [HTML]({{ '/docs/widgets/html/' | relative_url }}) widget: it finds a service with the data, writes a request to it and a template that shows the releases, and adds the widget to your page.

## Connect

The server is at:

```
https://staging.nuggit.io/mcp
```

Nuggit uses [OAuth](https://oauth.net/2/), so you sign in and approve the assistant on a Nuggit page. There is no token to copy.

### Claude

This works in Claude on the web and in the Claude desktop app.

1. Open **Settings**, then **Connectors**.
2. Choose **Add custom connector**.
3. Enter `Nuggit` as the name and `https://staging.nuggit.io/mcp` as the URL, then add it.
4. Choose **Connect** and sign in to Nuggit when it asks.

Then turn the connector on in a chat, from the tools menu of the message box.

### Claude Code

Run this in your terminal:

```
claude mcp add --transport http nuggit https://staging.nuggit.io/mcp
```

Then run `/mcp` inside Claude Code, choose `nuggit`, and sign in to Nuggit when it asks.

### Codex

Run this in your terminal:

```
codex mcp add nuggit --url https://staging.nuggit.io/mcp
```

Then sign in to Nuggit when it asks:

```
codex mcp login nuggit
```

### Manual configuration

If your assistant isn't listed here, or it can't connect to a remote server by itself, add Nuggit to its MCP configuration with [mcp-remote](https://www.npmjs.com/package/mcp-remote). It needs Node.js.

```json
"nuggit": {
  "command": "npx",
  "args": [
    "-y",
    "mcp-remote",
    "https://staging.nuggit.io/mcp"
  ]
}
```

mcp-remote opens a browser window for you to sign in to Nuggit the first time it runs.

## Permissions

When you approve an assistant, it gets one of two scopes:

- `read`: it can look at your pages and widgets, but it can't change anything.
- `write`: it can also create, change and delete pages, widgets and themes, and change your custom CSS.

An assistant with only the `read` scope is not given the tools that change things.

## Tools

These are the tools the assistant can use. They work on your own dashboard only.

### Pages

| Tool | What it does | Scope |
| --- | --- | --- |
| `list_dashboard_pages` | Lists your pages in order. | `read` |
| `get_dashboard_page` | Gets a page with the widgets in each of its columns. | `read` |
| `create_dashboard_page` | Adds a page, at the end unless you give a position. | `write` |
| `update_dashboard_page` | Changes the name, the [layout]({{ '/docs/#layouts' | relative_url }}) or the position of a page. | `write` |
| `delete_dashboard_page` | Deletes a page and all the widgets on it. | `write` |

### Widgets

| Tool | What it does | Scope |
| --- | --- | --- |
| `list_dashboard_widget_types` | Lists the [types of widgets]({{ '/docs/widgets/' | relative_url }}) you can add. | `read` |
| `describe_dashboard_widget_type` | Describes one type, with a JSON Schema of its settings. | `read` |
| `list_dashboard_widgets` | Lists the widgets of a page, by column and position. | `read` |
| `get_dashboard_widget` | Gets a widget with its settings. | `read` |
| `get_dashboard_widget_data` | Gets what a widget shows, like the entries of a feed, for the widgets that fetch [data from outside]({{ '/docs/#fetched-data' | relative_url }}). | `read` |
| `create_dashboard_widget` | Adds a widget to a page, at the end of its column unless you give a position. | `write` |
| `update_dashboard_widget` | Changes a widget, or moves it to another column or position. | `write` |
| `delete_dashboard_widget` | Deletes a widget and the widgets nested in it. | `write` |

### Themes

| Tool | What it does | Scope |
| --- | --- | --- |
| `list_dashboard_themes` | Lists the shared themes and your own, and which one is selected. | `read` |
| `select_dashboard_theme` | Applies a theme to your dashboard. | `write` |
| `create_dashboard_theme` | Adds a theme of your own. Select it to apply it. | `write` |
| `update_dashboard_theme` | Changes one of your own themes. | `write` |
| `delete_dashboard_theme` | Deletes one of your own themes. | `write` |

### Custom CSS

| Tool | What it does | Scope |
| --- | --- | --- |
| `get_dashboard_custom_styles` | Gets your [custom CSS]({{ '/docs/custom-css/' | relative_url }}). | `read` |
| `update_dashboard_custom_styles` | Replaces all of your custom CSS. | `write` |

## Good to know

- Deleting a page, a widget or a theme can't be undone. Most assistants ask you before they run a tool like this.
- When an assistant updates the settings of a widget, they are merged into the ones it has. A list replaces the whole list.
- Before it creates a widget, the assistant looks at the schema of its type, so it knows which settings are valid. If it sends something that isn't valid, it gets the error back and can fix it.
