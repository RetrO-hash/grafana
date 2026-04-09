## 2024-05-15 - [Refactor dangerouslySetInnerHTML]
**Vulnerability:** Usage of dangerouslySetInnerHTML with manual textUtil.sanitize calls in UI components.
**Learning:** Even sanitized usage of dangerouslySetInnerHTML can be risky as it relies on developers not forgetting the sanitize function. Grafana has a centralized `RenderUserContentAsHTML` component to abstract this away.
**Prevention:** Prefer using `RenderUserContentAsHTML` from `@grafana/ui` instead of raw `dangerouslySetInnerHTML` for better maintainability and security.
