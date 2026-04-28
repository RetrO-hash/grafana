
## 2024-05-20 - [XSS Fix] PanelDescription Vulnerability
**Vulnerability:** Found `dangerouslySetInnerHTML` in `PanelDescription` rendering user-controlled content without proper escaping.
**Learning:** React components sometimes bypass internal sanitation functions, like `textUtil.sanitize`, when using `dangerouslySetInnerHTML` with raw, unvalidated text directly, leaving them open to XSS.
**Prevention:** Avoid `dangerouslySetInnerHTML`. Use Grafana's `RenderUserContentAsHTML` wrapper instead which internally uses `textUtil.sanitize` and maps safely to standard DOM components.
