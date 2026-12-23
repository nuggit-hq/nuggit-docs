---
title: HTML
parent: Widgets
nav_order: 6
---

# HTML

The HTML widget shows your own markup, for example an `<iframe>` that embeds a page. The markup can also be built from the response of any URL, which lets you show data from a service that has no widget of its own.

To embed a page, a template is all you need:

```html
<iframe src="https://example.com/embed" height="300"></iframe>
```

To show data from a service, add a request, and read its response in the template. For example, request `https://api.example.com/v1/summary` and use this template:

{% raw %}
```html
<p>{{ response.total }} open tickets</p>
```
{% endraw %}

You need a `template`, a `request`, or both.

## Template

`template` is the markup to show, written as a [Liquid](https://shopify.github.io/liquid/) template. It can read two values: `response`, which is the response of the request, and `options`, which are the values you set in `options`. A JSON response is already parsed, so you can read its fields like {% raw %}`{{ response.total }}`{% endraw %}.

If there is no template, the response of the request is shown as it is. A request whose `response_format` is `html` can't have a template, as its HTML is shown as it is.

## Request

`request` is where the data comes from. It needs a `url` that starts with `http://` or `https://`. For your safety, the URL must point to a public address, so addresses on a private network, like `localhost` or `192.168.0.10`, are refused.

By default the request is a `get` that expects JSON. Change `http_method` to use another method, like `post`, and `response_format` to `html` if the service answers with HTML.

Use `params` for the values to send to the URL. They go in the query of the URL for methods that have no body, like `get`, and in the body for the others. The body is JSON, or a form when the `response_format` is `html`. For example, a `limit` of `5` and a `status` of `open`.

## Options

`options` are values for the template to read as `options`. They let you reuse one template with different values, without changing the markup. For example, set a `label` of `Open tickets`, and write {% raw %}`{{ options.label }}`{% endraw %} in the template.

## Caching

The response is kept for 15 minutes, so the service is not asked on every visit. Change `cache_ttl` to keep it for longer or shorter. It is in seconds, and it can't be less than 300, which is 5 minutes.

## Headers

Many services need a token to answer. Put it in the headers of the request instead of the URL, so it stays secret. For example, a header named `Authorization` with the value `Bearer 123456`.

The headers are stored encrypted. When you edit the widget again, their values are masked, and leaving a masked value as it is keeps the secret you set.

## Frame

The markup is shown without the frame around it by default, which suits an embedded page. Set `frameless` to `false` to show it inside the frame of the widget.

## Styling

The markup of your template can use the classes of [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/utilities/api/), so you don't need any CSS of your own. Their colors follow your theme.

| To get | Use |
| --- | --- |
| Subdued or highlighted text | `text-body-secondary`, `text-body-emphasis` |
| Primary, positive or negative text | `text-primary`, `text-success`, `text-danger` |
| Text sizes, from large to small | `fs-1` to `fs-6`, `small` |
| Space around or below an element | `my-3`, `mb-2`, `mb-3` |
| A list without bullets, with gaps | `list-unstyled`, `d-flex flex-column gap-2` |
| A list with lines between items | `list-group list-group-flush` on the list, `list-group-item` on each item |
| A list in one line | `list-inline` on the list, `list-inline-item` on each item |
| A list with a "Show more" button | `collapsible-list` |

`collapsible-list` belongs to Nuggit, not to Bootstrap. Put it on a `div` with `data-collapse-after`, the number of children to show before the "Show more" button. Use `-1` to never collapse.

To show when something happened, use the `date` filter of Liquid:

{% raw %}
```liquid
{{ response.created_at | date: "%b %d" }}
```
{% endraw %}

### Examples

Colors and sizes:

```html
<p class="text-body-secondary">Subdued text</p>
<p>Base text</p>
<p class="text-body-emphasis">Highlighted text</p>
<p class="text-primary">Primary text</p>
<p class="text-success">Positive text</p>
<p class="text-danger">Negative text</p>
<hr class="my-3">
<p class="fs-3">Large text</p>
<p class="small">Small text</p>
<a href="https://example.com">Link</a>
```

Lists:

```html
<ul class="list-inline">
  <li class="list-inline-item">3,321 points</li>
  <li class="list-inline-item">139 comments</li>
</ul>

<ul class="list-group list-group-flush">
  <li class="list-group-item px-0">With lines</li>
  <li class="list-group-item px-0">between items</li>
</ul>

<div class="collapsible-list d-flex flex-column gap-2" data-collapse-after="3">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
  <div>Behind "Show more"</div>
</div>
```

A lazily loaded image:

```html
<img src="https://picsum.photos/200" alt="" loading="lazy" class="img-fluid rounded">
```
