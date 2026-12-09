---
"@nl-rvo/css-progress-tracker": patch
"@nl-rvo/react-progress-tracker": patch
"@nl-rvo/component-library-css": patch
"@nl-rvo/component-library-react": patch
---

a11y(progress-tracker): render steps as a list and announce the status of each step

The progress tracker now renders an `ol` with an `li` per step, so assistive technology announces the number of steps and the position in the list. Steps with a link get an `aria-label` that adds the status after the label, for example "Gebouwen, huidige stap", "Projectgegevens, afgerond" or "Documenten, nog open". The current step also gets `aria-current="step"`. Use the new optional `statusLabel` prop on a step to translate or change the status text. The look of the tracker does not change.
