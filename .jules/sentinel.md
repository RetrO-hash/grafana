## 2024-05-13 - [Replaced dangerouslySetInnerHTML with RenderUserContentAsHTML]
**Vulnerability:** XSS vulnerability by rendering un-sanitized HTML via dangerouslySetInnerHTML.
**Learning:** Using dangerouslySetInnerHTML allows arbitrary code execution. Found out that this codebase has a secure RenderUserContentAsHTML utility component that sanitizes the content.
**Prevention:** Always use RenderUserContentAsHTML instead of dangerouslySetInnerHTML for rendering HTML.
