## 2024-05-15 - [XSS] EmptyListCTA Component
**Vulnerability:** The `EmptyListCTA` component utilized `dangerouslySetInnerHTML` directly with an unsanitized `infoBox` prop (`<div dangerouslySetInnerHTML={infoBox} />`), presenting a Cross-Site Scripting (XSS) risk if passed user-controlled content.
**Learning:** Reusable core components should sanitize HTML props by default, using established libraries, even if current usages pass trusted static strings, to prevent future XSS as the codebase evolves.
**Prevention:** Always wrap variables passed to `dangerouslySetInnerHTML` with `textUtil.sanitize()` from `@grafana/data` when rendering HTML objects.
