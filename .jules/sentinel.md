## 2023-10-24 - [XSS in PanelDescription]
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `packages/grafana-ui/src/components/PanelChrome/PanelDescription.tsx` where the `panelDescription` (which can be user-controlled data) was passed directly to `dangerouslySetInnerHTML`.
**Learning:** `dangerouslySetInnerHTML` must not be used with raw inputs. `@grafana/data` provides `textUtil.sanitize()` which wraps DOMPurify and strips harmful HTML while preserving safe structures.
**Prevention:** Always use `textUtil.sanitize()` or `renderMarkdown()` when dealing with user-controlled content passed to `dangerouslySetInnerHTML`.
