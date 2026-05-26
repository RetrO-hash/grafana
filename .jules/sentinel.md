## 2024-10-25 - XSS risk in plugin details and changelog
**Vulnerability:** Using dangerouslySetInnerHTML for potentially untrusted markdown content in plugin details and changelog.
**Learning:** Always use RenderUserContentAsHTML or textUtil.sanitize instead of raw dangerouslySetInnerHTML for external markdown.
**Prevention:** Use @grafana/ui RenderUserContentAsHTML for all markdown/HTML content.
