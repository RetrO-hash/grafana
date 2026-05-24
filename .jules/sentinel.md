## 2024-05-18 - [Prevent XSS in Plugin Admin Details]
**Vulnerability:** Use of `dangerouslySetInnerHTML` for potentially user-controlled input in `PluginDetailsBody`, `Changelog`, and `PluginDetailsDeprecatedWarning`.
**Learning:** Even if data like readme or changelog is partially sanitized or sourced from markdown upstream, injecting it directly into the DOM using `dangerouslySetInnerHTML` presents a defense-in-depth risk if upstream sanitization fails or bypasses are found.
**Prevention:** Use `@grafana/ui`'s `RenderUserContentAsHTML` component to safely render user-supplied HTML content. This provides a strong, centralized defense-in-depth approach for DOM injection.
