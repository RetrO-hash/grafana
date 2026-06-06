## 2024-05-01 - Add sanitization to PanelDescription
**Vulnerability:** XSS vulnerability in PanelDescription component due to unsanitized HTML input passed to dangerouslySetInnerHTML.
**Learning:** Even though descriptions originating from internal processes like `renderMarkdown` might be sanitized, a component that receives an explicit unconstrained string prop (`description: string`) and sets it as inner HTML must defensively sanitize its inputs to prevent arbitrary execution if used differently or with unfiltered sources.
**Prevention:** Use `textUtil.sanitize()` from `@grafana/data` to explicitly clean contents before rendering with `dangerouslySetInnerHTML`.
