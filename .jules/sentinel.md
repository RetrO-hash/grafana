## 2024-05-24 - Initial setup\n
## 2024-05-24 - Cross-Site Scripting (XSS) in PanelDescription
**Vulnerability:** The `PanelDescription` component in Grafana UI was using `dangerouslySetInnerHTML` to render user-provided descriptions without any sanitization, which could lead to XSS vulnerabilities if malicious script tags were embedded.
**Learning:** Even internal structural components like `PanelDescription` which might normally render Markdown should still explicitly sanitize their HTML content before rendering it, as descriptions can often originate from user-supplied dashboard configurations.
**Prevention:** Always use `@grafana/data`'s `textUtil.sanitize()` (or `DOMPurify`) whenever using `dangerouslySetInnerHTML`, even if the string is expected to be "trusted" markdown, unless it is strictly hardcoded.
