## 2024-06-19 - [XSS in Panel Description]
**Vulnerability:** Potential XSS due to unsanitized `panelDescription` being passed directly to `dangerouslySetInnerHTML` in `PanelDescription.tsx`.
**Learning:** Even internal UI components used for rendering user-defined panel metadata must explicitly sanitize input, as descriptions can be crafted by potentially malicious users and shared via dashboards.
**Prevention:** Always use `@grafana/data`'s `textUtil.sanitize()` when rendering strings via `dangerouslySetInnerHTML` to ensure only safe HTML tags and attributes are allowed.
