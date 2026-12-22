---
"@nl-rvo/css-progress-tracker": patch
"@nl-rvo/react-progress-tracker": patch
"@nl-rvo/component-library-css": patch
"@nl-rvo/component-library-react": patch
---

a11y(progress-tracker): address WCAG review feedback on step status and title

The step status is now visually hidden text inside the link instead of an aria-label, so the visible step label stays the accessible name (WCAG 2.5.3 Label in Name) and cannot drift out of sync. The current step is announced once via aria-current="step", without a duplicate status text. The new optional title prop renders the tracker title above the list and links it with aria-labelledby, instead of using a start step as the first list item.
