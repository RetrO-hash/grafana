## 2025-02-14 - Fix Stored XSS in Panel Description
**Vulnerability:** Found `dangerouslySetInnerHTML` directly using unsanitized user input in `packages/grafana-ui/src/components/PanelChrome/PanelDescription.tsx` for panel descriptions.
**Learning:** React's `dangerouslySetInnerHTML` was used to render markdown but skipped sanitization for plain text or un-rendered content in `PanelDescription`, allowing potential stored XSS.
**Prevention:** Use the centralized `@grafana/data` library's `renderMarkdown` function which applies `DOMPurify` to sanitize HTML output before setting it in `dangerouslySetInnerHTML`.
