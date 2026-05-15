## 2024-05-18 - [XSS] Unsanitized Panel Description in PanelChrome
**Vulnerability:** XSS via `dangerouslySetInnerHTML` when rendering Panel descriptions in `PanelDescription.tsx`.
**Learning:** `dangerouslySetInnerHTML` was used directly with a potentially user-controlled or third-party-controlled description. While it might be safe if we control it 100%, when a user can import a panel json, they can insert malicious scripts into the description that would execute on hover.
**Prevention:** Use `RenderUserContentAsHTML` from `@grafana/ui` instead of raw `dangerouslySetInnerHTML` to automatically sanitize user-provided HTML content via `textUtil.sanitize()`.
