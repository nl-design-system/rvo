---
"@nl-rvo/css-alert": patch
"@nl-rvo/react-alert": patch
"@nl-rvo/design-tokens": patch
"@nl-rvo/component-library-css": patch
"@nl-rvo/component-library-react": patch
---

style(button, alert): use lintblauw for the subtle button and show the word "Sluiten" on the alert close button

The subtle button is now lintblauw instead of donkerblauw and no longer has a white background. The alert close button no longer overrides the icon colour and shows the text "Sluiten" next to the icon. Use the new optional `closeButtonLabel` prop to translate the text.
