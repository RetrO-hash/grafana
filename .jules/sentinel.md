## 2024-11-20 - XSS Vulnerability via dangerouslySetInnerHTML in Plugin Details
**Vulnerability:** Found `dangerouslySetInnerHTML` rendering the plugin README in `public/app/features/plugins/admin/components/PluginDetailsBody.tsx`. Content sourced from external plugins needs to be properly sanitized before rendering into the DOM, otherwise it represents a Cross-Site Scripting (XSS) vulnerability.
**Learning:** React frontend components rendering potentially external content (like plugin readmes or descriptions) should centralize sanitization over the app and avoid raw `dangerouslySetInnerHTML`.
**Prevention:** Always use `@grafana/ui`'s `RenderUserContentAsHTML` instead of `dangerouslySetInnerHTML` when rendering markdown or HTML strings from plugins to prevent XSS.
