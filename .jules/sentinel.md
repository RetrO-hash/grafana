## 2026-04-08 - [Replace dangerouslySetInnerHTML]
**Vulnerability:** XSS (Cross-Site Scripting) vulnerability when using dangerouslySetInnerHTML, even with textUtil.sanitize.
**Learning:** Grafana provides a purpose-built UI component called RenderUserContentAsHTML from @grafana/ui that handles safe rendering of user content.
**Prevention:** Avoid using dangerouslySetInnerHTML entirely. Use RenderUserContentAsHTML or renderMarkdown to prevent XSS.
