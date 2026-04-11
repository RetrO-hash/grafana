## 2024-05-15 - [Refactored dangerouslySetInnerHTML for Security]
**Vulnerability:** The `News` component used `dangerouslySetInnerHTML` to render content without leveraging the central sanitization wrapper `RenderUserContentAsHTML`. Although the text was processed by `textUtil.sanitize`, relying directly on `dangerouslySetInnerHTML` runs the risk of accidental desanitization or bypass.
**Learning:** Found that `RenderUserContentAsHTML` from `@grafana/ui` exists exactly to prevent explicit uses of `dangerouslySetInnerHTML` and ensure consistent sanitization.
**Prevention:** Consistently use `RenderUserContentAsHTML` instead of `dangerouslySetInnerHTML` for any HTML rendering.
