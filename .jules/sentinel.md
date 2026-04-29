## 2024-04-29 - [Stored XSS in Plugin Components]
**Vulnerability:** Found `dangerouslySetInnerHTML` being used for rendering plugin READMEs, changelogs, and deprecation warnings in the admin UI, which are provided by external/third-party plugins.
**Learning:** Even though some data may be expected to come from the backend or trusted sources, plugin-provided metadata is a common vector for stored XSS if not explicitly sanitized. Using raw HTML insertion is dangerous for external content.
**Prevention:** Consistently use the `@grafana/ui` library's `RenderUserContentAsHTML` component or explicit sanitization routines (`DOMPurify`) when rendering third-party markdown or HTML content, replacing `dangerouslySetInnerHTML`.
