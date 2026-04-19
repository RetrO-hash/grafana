## 2024-05-15 - Remote Plugin Details XSS
**Vulnerability:** XSS risk via `dangerouslySetInnerHTML` in Plugin details UI rendering unverified remote GCOM data (changelog, readme, status).
**Learning:** External plugin data returned from APIs must be sanitized.
**Prevention:** Always use `<RenderUserContentAsHTML>` instead of `dangerouslySetInnerHTML` for any externally-sourced markdown/HTML content in React components.
