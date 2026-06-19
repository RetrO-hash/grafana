## 2024-05-18 - XSS in EmptyListCTA
**Vulnerability:** The `EmptyListCTA` component uses `dangerouslySetInnerHTML` to render the `infoBox` property without sanitizing the input.
**Learning:** The `infoBox` content is sometimes constructed from un-sanitized external input.
**Prevention:** Sanitize the `infoBox` content before rendering it using `dangerouslySetInnerHTML`, for example by wrapping it with `textUtil.sanitize()` or importing the `textUtil` object from `@grafana/data` and applying the sanitization.
