---
"@nl-rvo/css-layout-flow": patch
"@nl-rvo/react-layout-flow": patch
---

fix(layout-flow): keep explicit alignment utilities authoritative

Alignment utilities now keep their intended effect when CSS minifiers merge direction selectors with form-field selectors. This restores centred content in the empty overview pattern without changing the default direction behaviour.
