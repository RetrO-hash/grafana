## 2024-05-24 - [Replaced dangerouslySetInnerHTML with RenderUserContentAsHTML]
**Vulnerability:** XSS (Cross-Site Scripting) vulnerability potential in `PanelDescription.tsx` where user-provided description was rendered directly using `dangerouslySetInnerHTML`.
**Learning:** Grafana UI provides a built-in safe component `RenderUserContentAsHTML` to sanitize HTML content, which should be the standard replacement for raw `dangerouslySetInnerHTML`.
**Prevention:** Always use `@grafana/ui`'s `RenderUserContentAsHTML` or `@grafana/data`'s `renderMarkdown` to display untrusted, user-provided HTML/markdown content instead of relying on `dangerouslySetInnerHTML`.
