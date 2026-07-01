## 2024-05-13 - [Sanitize PanelDescription]
**Vulnerability:** XSS via panel description in Dashboard Panel settings. The `PanelDescription` component in `@grafana/ui` uses `dangerouslySetInnerHTML` without sanitization.
**Learning:** `panelDescription` is user-controlled and must be sanitized using `@grafana/data`'s `textUtil.sanitize()`.
**Prevention:** Always sanitize variables rendered through `dangerouslySetInnerHTML` using `textUtil.sanitize` or `renderMarkdown`.
