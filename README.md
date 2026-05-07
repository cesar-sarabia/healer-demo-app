# Healer Demo App

A simple static web app used as a test playground for the **Playwright AI Healer** plugin.

## What's inside

Three sections covering the most common UI patterns you find in real apps:

- **Login form** — input fields, button, validation messages
- **Contact form** — text inputs, select dropdown, textarea
- **Users table** — search, add, delete with confirmation modal

Login credentials: `demo` / `demo123`

## Run it

No build, no dependencies. Just serve the folder:

```bash
npx serve .
```

Or open `index.html` directly in your browser.

## Why it exists

The AI Healer plugin needs an app where we can deliberately break the HTML
(rename IDs, change classes, restructure elements) to prove the healer can
recover. This is that app.

The plugin lives in a separate repo — this app is just the test target.

## Selectors

Every interactive element has a `data-testid` attribute. Tests should use
those when possible. To stress-test the healer, you can rename the testids,
change IDs, or reorder elements — that's the whole point.
