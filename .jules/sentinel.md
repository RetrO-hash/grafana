## 2025-05-15 - [XSS in Panel Description via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability in `packages/grafana-ui/src/components/PanelChrome/PanelDescription.tsx` where user-controlled panel description text was inserted into the DOM directly using `dangerouslySetInnerHTML`.
**Learning:** React's `dangerouslySetInnerHTML` should never be used on unstructured or untrusted input unless strictly necessary, and there's a custom Grafana component `RenderUserContentAsHTML` explicitly created to handle safe HTML rendering for user-entered content over the app.
**Prevention:** Avoid `dangerouslySetInnerHTML` across UI components dealing with Dashboard or Panel metadata, and default to `<RenderUserContentAsHTML>` to ensure text sanitization happens effectively.
