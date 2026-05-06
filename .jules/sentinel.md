## 2024-05-06 - Replace dangerouslySetInnerHTML with RenderUserContentAsHTML
**Vulnerability:** Cross-Site Scripting (XSS) due to unescaped user-supplied plugin changelogs, descriptions, and readmes.
**Learning:** Found several components using `dangerouslySetInnerHTML` directly, exposing users to XSS attacks via user-supplied 3rd-party plugin configuration and descriptions.
**Prevention:** Use the provided `<RenderUserContentAsHTML>` wrapper component which internally uses `textUtil.sanitize()` and correctly avoids unsanitized inputs reaching the DOM.
