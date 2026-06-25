## 2024-05-15 - [XSS in PanelDescription]
**Vulnerability:** XSS vulnerability found in PanelDescription component where raw markdown text was passed to dangerouslySetInnerHTML.
**Learning:** Found an instance where user-controlled string was passed without sanitization. Grafana has a `textUtil.sanitize()` from `@grafana/data` to strip malicious content.
**Prevention:** Ensure that any user-controlled Markdown or HTML text is sanitized by either `RenderUserContentAsHTML` or `textUtil.sanitize()` before being passed to dangerouslySetInnerHTML.
