---
"@nl-rvo/design-tokens": minor
"@nl-rvo/component-library-css": minor
"@nl-rvo/component-library-react": minor
---

style(design-tokens): make font sizes fluid following the Rijkshuisstijl type scale

The `--rvo-font-size-*` tokens are now fluid and scale between a minimum (viewport of 400px) and a maximum (viewport of 1200px), for example `--rvo-font-size-md` goes from 16px to 20px. The values follow the typography scale of the Rijkshuisstijl and the Rijkshuisstijl Community. The document font size no longer uses a fixed 18px and now uses `--rvo-font-size-md`, so all text that uses a font size token scales with the viewport.

Heading 6 now uses `--rvo-font-size-md` instead of `--rvo-font-size-sm`, so it has the same size as in the Rijkshuisstijl Community.
