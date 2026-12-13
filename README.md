# #084 — Functional Contact Form (Intermediate)

A validated contact form with a local inbox.

## Features
- Full client-side validation: name, email format, required topic, subject length (5–80), message length (20–1000) with per-field error messages.
- **Simulated send (labelled in the UI):** no real email is sent. Valid messages are stored in `localStorage` only.
- Inbox view with search, topic filter, delete, clear-all, message count, empty states, and JSON download export.
- Character counter, XSS-safe rendering of stored messages.

## Run
Open `index.html` directly in a browser (`file://` works). No server, build step, or internet needed.

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, inline SVG logo, `localStorage` persistence. No CDN, external assets, or APIs.

## Honest limits
- Sending is simulated — there is no backend, SMTP, or email delivery of any kind.
- Messages exist only in this browser's localStorage; clearing browser data deletes them.
- Validation is client-side only and is not a security control.

Built by MITHAIGHAR TOUFIQ
