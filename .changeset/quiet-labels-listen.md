---
"@nl-rvo/react-form-field": patch
"@nl-rvo/react-form-checkbox": patch
"@nl-rvo/component-library-react": patch
"@nl-rvo/component-library-css": patch
---

a11y(form-field): link helper text to the field and drop group role

Screen readers did not read the helper text, the error or the warning when the user reached a form field, because the field was not linked to them. The field now refers to them with `aria-describedby`, also for a single checkbox. A single field no longer gets `role="group"`, because the label already names it and the name was read twice. Checkbox group and Radio button group keep `role="group"` with the label as name. The documentation of Formfield explains how to make helper text accessible.
