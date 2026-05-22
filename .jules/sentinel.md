## 2024-05-24 - [Sanitize infoBox in EmptyListCTA]
**Vulnerability:** XSS risk via `dangerouslySetInnerHTML`
**Learning:** `EmptyListCTA` accepted raw HTML for `infoBox` without sanitization.
**Prevention:** Use `textUtil.sanitize` on HTML inputs before rendering with `dangerouslySetInnerHTML`.
