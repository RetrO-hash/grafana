## 2024-05-15 - [Defense in Depth] Sanitize PrismJS highlighting

**Vulnerability:** None strictly present, but high risk for potential XSS via PrismJS syntax highlighting injected into `dangerouslySetInnerHTML`.
**Learning:** PrismJS typically escapes HTML strings natively when syntax highlighting. However, depending on external libraries alone for safety before injecting directly into the DOM can lead to accidental XSS if there's a bug in PrismJS. `textUtil.sanitize()` from `@grafana/data` acts as a solid defense-in-depth layer using DOMPurify without removing the 'span' and 'class' elements Prism outputs.
**Prevention:** In React, strictly wrap variables injected via `dangerouslySetInnerHTML` with `textUtil.sanitize()` (or similar DOMPurify utility) even if the data comes from external presentation libraries, ensuring defense-in-depth.
