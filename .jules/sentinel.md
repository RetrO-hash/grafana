## 2024-04-11 - [Use RenderUserContentAsHTML instead of dangerouslySetInnerHTML]
**Vulnerability:** XSS through dangerouslySetInnerHTML.
**Learning:** Grafana has `RenderUserContentAsHTML` to replace `dangerouslySetInnerHTML`.
**Prevention:** Use `RenderUserContentAsHTML` or `renderMarkdown` instead of `dangerouslySetInnerHTML`.
