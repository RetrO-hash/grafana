## 2024-10-24 - [XSS vulnerability in RawQuery output]
**Vulnerability:** Found XSS vulnerability where `Prism.highlight` output was rendered directly using `dangerouslySetInnerHTML`.
**Learning:** `Prism.highlight` output is not guaranteed to be safe from XSS. The application's UI components must manually sanitize this output using a function like `textUtil.sanitize()` before passing it to `dangerouslySetInnerHTML`.
**Prevention:** Always wrap `Prism.highlight` output with `@grafana/data`'s `textUtil.sanitize()` before rendering it via `dangerouslySetInnerHTML`.
