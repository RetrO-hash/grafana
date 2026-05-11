## 2026-05-11 - [XSS] dangerouslySetInnerHTML using external plugin data
**Vulnerability:** XSS vulnerability in the Plugin admin page due to the use of `dangerouslySetInnerHTML` to render untrusted plugin readme and changelog data from the remote plugin catalog without prior sanitization.
**Learning:** External API data, such as markdown from the plugin catalog, should always be treated as untrusted, even if it is fetched from a known Grafana API.
**Prevention:** Always use `<RenderUserContentAsHTML>` from `@grafana/ui` (or DOMPurify) when rendering markdown/HTML from external sources instead of `dangerouslySetInnerHTML`.
