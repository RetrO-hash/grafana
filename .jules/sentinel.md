## 2024-05-24 - React XSS Fixes with RenderUserContentAsHTML
**Vulnerability:** Occasional use of React's `dangerouslySetInnerHTML` for content sourced from user inputs like annotations.
**Learning:** Even though `textUtil.sanitize()` is sometimes used around it, it's safer and less error-prone to use `@grafana/ui`'s `RenderUserContentAsHTML` component. Using `RenderUserContentAsHTML` abstracts and enforces sanitization centrally.
**Prevention:** Always prefer `RenderUserContentAsHTML` from `@grafana/ui` or `renderMarkdown` from `@grafana/data` instead of using `dangerouslySetInnerHTML` directly to ensure sanitization is consistently applied.
