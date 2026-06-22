## 2024-06-22 - Sanitize unverified plugin descriptions to prevent XSS
**Vulnerability:** Found multiple instances where plugin metadata (e.g. readmes from remote URLs) and arbitrary configuration inputs (like infoBox) were passed unsanitized directly into React's dangerouslySetInnerHTML.
**Learning:** Third-party data like plugin readmes or dynamic user-provided CTA fields are untrusted. In Grafana, any such usage must be wrapped in `textUtil.sanitize()` from `@grafana/data` to strip scripts/event handlers.
**Prevention:** Audit codebase for any new instances of `dangerouslySetInnerHTML`. Require developers to justify omitting `textUtil.sanitize` on PRs modifying component inputs.
