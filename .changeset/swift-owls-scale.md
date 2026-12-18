---
"@nl-rvo/design-tokens": patch
"@nl-rvo/css-accordion": patch
"@nl-rvo/css-card": patch
"@nl-rvo/css-card-experimental": patch
"@nl-rvo/css-expandable-content": patch
"@nl-rvo/css-form-radio-button": patch
"@nl-rvo/css-form-select": patch
"@nl-rvo/css-form-fieldset": patch
"@nl-rvo/css-form-text-input": patch
"@nl-rvo/css-hero": patch
"@nl-rvo/css-menubar": patch
---

style(design-tokens): make typography, spacing and sizes fluid

The font size tokens now follow the fluid type scale of the Rijkshuisstijl and the Rijkshuisstijl Community and scale between a 400px and a 1200px wide viewport, for example `--rvo-font-size-md` goes from 16px to 20px, heading 6 uses `--rvo-font-size-md` like in the Rijkshuisstijl Community, and the document font size uses `--rvo-font-size-md` instead of a fixed 18px. To keep components in proportion with the text, the space, size (and so icon) and border radius tokens and the fixed sizes of components scale in the same ratio as `--rvo-font-size-md`, so they keep their former pixel value where the body text is 18px; line thickness, the logo and page layout widths stay fixed. Components use the step of the font size scale that the Rijkshuisstijl Community uses for the same element, for example `md` for buttons, menu items, breadcrumbs and form legends, `lg` for card and accordion titles and `xl` for the hero title, and other size variants of a component move along by the same number of steps. A root element with the `rvo-theme` class now keeps the font size of the browser and its body gets the document font size, because a fluid font size on the root element would scale every `rem` based token twice.
