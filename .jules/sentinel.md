## 2024-05-31 - [Prevent XSS in PanelChrome component]
**Vulnerability:** Found a potential XSS vulnerability where Panel Description was being rendered using dangerouslySetInnerHTML without being sanitized.
**Learning:** `dangerouslySetInnerHTML` was used directly with `panelDescription` without `textUtil.sanitize()` from `@grafana/data`, which is prone to XSS attacks if descriptions contain malicious scripts.
**Prevention:** Always sanitize inputs directly before rendering them in `dangerouslySetInnerHTML` using `textUtil.sanitize()` from `@grafana/data`.
