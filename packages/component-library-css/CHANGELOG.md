# @nl-rvo/component-library-css

## 5.2.2

### Patch Changes

- 76b1e09: a11y(progress-tracker): render steps as a list and announce the status of each step

  The progress tracker now renders an `ol` with an `li` per step, so assistive technology announces the number of steps and the position in the list. Steps with a link get an `aria-label` that adds the status after the label, for example "Gebouwen, huidige stap", "Projectgegevens, afgerond" or "Documenten, nog open". The current step also gets `aria-current="step"`. Use the new optional `statusLabels` prop on the progress tracker to translate the status texts, for example to English, or `statusLabel` on a single step to override its text. The look of the tracker does not change.

- d9265aa: a11y(table): announce the sort state to screen readers

  Every column header always had `aria-sort="descending"` unless the column was sorted ascending, so screen readers such as VoiceOver announced a wrong state. Now only the sorted column has `aria-sort`, set to `ascending` or `descending`, and all other columns have none. Columns that are not sortable no longer render a button, and the sort icons are hidden from assistive technology.

- Updated dependencies [c55a387]
- Updated dependencies [76b1e09]
- Updated dependencies [d9265aa]
- Updated dependencies [6c75c43]
- Updated dependencies [2c2b504]
  - @nl-rvo/css-timeline@0.1.0
  - @nl-rvo/css-progress-tracker@1.4.4
  - @nl-rvo/css-table@1.10.2
  - @nl-rvo/css-tabs@3.0.0
  - @nl-rvo/utility-background@1.1.3
  - @nl-rvo/utility-border@1.2.1
  - @nl-rvo/utility-text@1.1.3
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 5.2.1

### Patch Changes

- 5eb29fd: style(button, alert): use lintblauw for the subtle button and show the word "Sluiten" on the alert close button

  The subtle button is now lintblauw instead of donkerblauw and no longer has a white background. The alert close button no longer overrides the icon colour and shows the text "Sluiten" next to the icon. Use the new optional `closeButtonLabel` prop to translate the text.

- d36e198: Dependency updates
- Updated dependencies [5eb29fd]
- Updated dependencies [42072e1]
- Updated dependencies [d36e198]
  - @nl-rvo/css-alert@1.7.4
  - @nl-rvo/css-footer@1.11.3
  - @nl-rvo/utility-background@1.1.3
  - @nl-rvo/utility-border@1.2.1
  - @nl-rvo/utility-text@1.1.3
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 5.2.0

### Minor Changes

- 55ed806: feat(menubar): bring back the active state of a menu item

  The menu item for the current page had no visible state since a fix in May 2025, so users could not see where they were. A menu item now accepts `active`. It gets an underline of 1px that becomes 2px on hover and focus, and the link gets `aria-current="page"` so screen readers announce it too. The hover and focus thickness now come from component tokens and the unused `topnav.item.active.font-weight` token is replaced by `topnav.item.active.text-decoration` and `topnav.item.active.text-decoration-thickness`.

### Patch Changes

- 70e6648: Roll-up build doesnt generate @import in index.css
- 0f6f4bb: style(alert): cap the content of an alert at 608px and centre it

  On a wide screen the lines of text in an alert became too long to read. The icon, text and close button are now centred as one group with a maximum width of 608px, from the new token `--rvo-alert-container-max-inline-size`. The background of the alert still spans the full width, and the `maxWidth` property of the component still sets a different width.

- 6f4a666: style(button): give subtle buttons a white background and rounded corners

  Subtle and warning-subtle buttons had no background, so their rounded corners were not visible and they lost contrast on coloured backgrounds. They now have a white background in every state. The secondary button also keeps its white background on focus instead of turning transparent.

- d98d6a8: fix(form-feedback): keep the icon at the top of a multi-line message

  When a message in a form field ran over multiple lines, the icon was centred vertically next to the text. The icon now stays at the top, with a margin of 4px from the new token `--rvo-form-feedback-icon-margin-block-start`.

- 8283147: fix(list): keep inline content in an icon list item together

  A list item of an unordered list with an icon (`rvo-ul--icon`) was a flex container, so text next to an inline element such as a link was split into separate columns. The list item is now a normal list item with the icon positioned in the padding, so mixed text and inline elements stay in one piece and long lines wrap under the text instead of under the icon. The icon looks the same as before.

- Updated dependencies [55ed806]
- Updated dependencies [70e6648]
- Updated dependencies [70e6648]
- Updated dependencies [0f6f4bb]
- Updated dependencies [d98d6a8]
- Updated dependencies [8283147]
  - @nl-rvo/css-menubar@1.8.0
  - @nl-rvo/css-form-fieldset@1.8.1
  - @nl-rvo/css-form-radio-button@1.5.3
  - @nl-rvo/css-form-select@1.6.2
  - @nl-rvo/css-form-text-input@1.0.2
  - @nl-rvo/css-form-textarea@1.6.3
  - @nl-rvo/css-heading@2.4.2
  - @nl-rvo/css-icon@1.7.2
  - @nl-rvo/css-accordion@1.4.4
  - @nl-rvo/css-alert@1.7.3
  - @nl-rvo/css-button@2.2.4
  - @nl-rvo/css-link@1.7.4
  - @nl-rvo/css-form-feedback@1.5.2
  - @nl-rvo/css-ordered-unordered-list@1.5.2
  - @nl-rvo/utility-background@1.1.2
  - @nl-rvo/utility-border@1.2.0
  - @nl-rvo/utility-text@1.1.2
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 5.1.0

### Minor Changes

- 38d8844: feat(form-fieldset): clean up fieldset styling and add border-radius utilities

  Removes background colour, padding, and border radius from `rvo-form-fieldset`.
  Those visual responsibilities now belong to the wrapping element, composable via
  existing utilities (`rvo-bg--grijs-100`, `rvo-padding--xl`, `rvo-layout-column`,
  `rvo-layout-gap--xl`, `rvo-border-start-end-radius--2xl`). Also resets browser
  defaults (`min-inline-size`, `padding`, `margin`) and adds a `legend-gap` token
  to control the spacing between the legend and the first field independently of the
  field-to-field gap.

  Adds `rvo-border-radius--{sm|md|lg|xl|2xl}` for uniform border radius and
  `rvo-border-{start-start|start-end|end-start|end-end}-radius--{size}` for
  per-corner logical-property variants to `utility-border`.

  Also fixes a bug where the form-field description element was always rendered as
  an empty `<div>` even when no `helperText` or `expandableHelperText` was provided.

### Patch Changes

- 5961895: a11y(page-number-navigation): make focused link visible

  It was unclear which item had keyboard focus in the page number navigation, because the links had no focus indicator. Links are now underlined on keyboard focus, like on hover, with the focus thickness of the link component.

- 837ee8f: fix(link): restore underline on hover and focus for links inside block containers

  Since the architecture refactor `.rvo-link__text` used `display: inline-flex`. An atomic inline box does not inherit `text-decoration` from its parent, so links whose anchor is `display: block` (for example the card title link with `fullCardLink`) lost their underline on hover and focus. The text wrapper is a block-level flex container again, as it was before the refactor.

- b516c70: fix(logo): keep the logo title link in its rest state after a mouse click and show a 2px underline on keyboard focus plus hover

  After a mouse click the title link kept `:focus` and showed the thick black focus underline. It now looks like the rest state again. When the link has keyboard focus and is hovered, the underline stays visible at the hover thickness instead of disappearing.

- be7d61a: refactor(tabs): use component tokens for sizes and remove var fallbacks

  The tabs SCSS referenced common tokens directly for the sm, md and lg sizes and used invalid fallback values in `var()`. Added the component tokens `--rvo-tabs-sm-*`, `--rvo-tabs-md-*` and `--rvo-tabs-lg-*` for font size and gap, which reference the common tokens, and removed all fallbacks. Visual output is unchanged.

- 3c94570: Removed @imports from index.scss and now using @use to target specific css files in node-modules of this package to generate the inline code
- 8a4ae9a: fix(button, link): reduce icon-text gap from 12px to 8px

  The gap between icon and adjacent text in the button and link components has been reduced from `--rvo-space-sm` (12px) to `--rvo-space-xs` (8px). This applies to all button variants with icons and to link elements using `.rvo-link__text` or `.rvo-link--with-icon`.

- 1400da9: fix(progress-tracker): use the link component states for step links

  The step links of the progress tracker overrode the underline with a custom `text-decoration` rule, which reset the underline thickness on hover and focus. The step links now use the `noUnderline` option of the link component, so hover and focus look the same as the link component: an underline of 2px on hover and 4px on focus. The links still have no underline in the rest state.

- Updated dependencies [5961895]
- Updated dependencies [837ee8f]
- Updated dependencies [38d8844]
- Updated dependencies [b516c70]
- Updated dependencies [be7d61a]
- Updated dependencies [8a4ae9a]
- Updated dependencies [1400da9]
  - @nl-rvo/css-page-number-navigation@1.6.2
  - @nl-rvo/css-link@1.7.3
  - @nl-rvo/css-form-fieldset@1.8.0
  - @nl-rvo/utility-border@1.2.0
  - @nl-rvo/css-logo@1.5.3
  - @nl-rvo/css-tabs@2.1.2
  - @nl-rvo/css-button@2.2.3
  - @nl-rvo/css-progress-tracker@1.4.3
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text@1.1.2
  - @nl-rvo/utility-text-types@2.1.1
  - @nl-rvo/css-accordion@1.4.3
  - @nl-rvo/utility-background@1.1.2

## 5.0.3

### Patch Changes

- d0debaf: fix(button, link): replace focus ring with underline, align hover/focus styles

  All button variants now show a 4px underline on focus instead of the Utrecht focus ring. Solid variants (primary, secondary, quaternary, warning) use their existing text color for the underline. Subtle, tertiary, and warning-subtle keep their base colors (donkerblauw, hemelblauw, rood) on focus and when hovering a focused button. Hover also adds a 2px underline for all variants without changing background or text color.

  The link component now uses a text-underline-offset of 25% at all states (base, hover, active, focus). This ensures the underline remains visible even with descender-heavy text — without sufficient offset the line was hidden behind characters like g, j, and y.

- fc941a9: fix(form-field, radio-button, checkbox): make labels fully clickable and show pointer cursor

  The form-field label had `id={id}` instead of `htmlFor={id}`, which meant clicking
  the label did not activate the associated form control (e.g. checkbox, text input).
  Also fixes a mismatch where `aria-labelledby` referenced `${id}-label` but the
  label's id was `${id}`. Radio button and checkbox labels now show a pointer cursor
  on hover (via `--utrecht-action-activate-cursor`) and a not-allowed cursor when disabled.

- b56f374: fix(logo): use rvo-link states for the logo title link

  The logo title link no longer draws a large double outline around the whole logo on focus. The title is now a regular `rvo-link` (lintblauw), so it shares the focus state of every other link. Font weight stays the same in every state, there is no underline on hover and no background on focus. The whole logo stays clickable through the existing overlay.

- a3e14e9: Align textarea styling with textinput

  - Switch textarea to render `utrecht-textarea` classes so it inherits padding,
    font-family, font-size, color, and border tokens from the utrecht base +
    `--utrecht-form-control-*` tokens.
  - Focus and invalid-focus states now match textinput exactly (outline
    color/width/style + `--rvo-textbox-outline-offset`,
    `--rvo-textbox-invalid-focus-*`).
  - Widths use `--utrecht-textarea-max-inline-size`
    (`--rvo-textbox-{xs,sm,md,lg}-width`) instead of hardcoded `inline-size`.
  - Remaining-chars span renamed from `rvo-textarea__remaining-chars` to
    `utrecht-textarea-remaining-chars` to align with textinput.

- e52e9fd: fix(link): show link focus styles on :focus-visible only

  Link focus styles were applied on `:focus`, so they also appeared after a mouse click. They now follow `:focus-visible`, which keeps the clear focus indicator for keyboard users and drops it for pointer users. The hover exclusions in link, footer and alert and the focus underline in the progress tracker follow the same rule.

- 5fc9b29: fix(link): update call-to-action style and token values

  Add font-size (18px) and bold font-weight to the call-to-action variant. Remove Utrecht focus outline in favour of text-decoration underline. Fix outline variant hover colors to use `rvo.color.violet` instead of `rvo.color.violet-750`.

- 7b42029: Fix unresolvable `@import` references in the CSS bundle. Removed the import of the no longer existing `css-form-field-label` package (its styles are part of `css-form-field`), corrected the package names of `css-form-file-input`, `css-form-text-input` and the utility packages, and added `css-skeleton` and `css-tag` as dependencies so they are installed together with the component library.
- Updated dependencies [d0debaf]
- Updated dependencies [fc941a9]
- Updated dependencies [b56f374]
- Updated dependencies [a3e14e9]
- Updated dependencies [e52e9fd]
- Updated dependencies [5fc9b29]
- Updated dependencies [8af4738]
  - @nl-rvo/css-button@2.2.2
  - @nl-rvo/css-link@1.7.2
  - @nl-rvo/utility-background@1.1.2
  - @nl-rvo/utility-border@1.1.2
  - @nl-rvo/utility-text@1.1.2
  - @nl-rvo/css-form-checkbox@1.4.2
  - @nl-rvo/css-form-radio-button@1.5.2
  - @nl-rvo/css-logo@1.5.2
  - @nl-rvo/css-form-textarea@1.6.2
  - @nl-rvo/css-footer@1.11.2
  - @nl-rvo/css-alert@1.7.2
  - @nl-rvo/css-progress-tracker@1.4.2
  - @nl-rvo/css-menubar@1.7.2
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text-types@2.1.1
  - @nl-rvo/css-accordion@1.4.2

## 5.0.2

### Patch Changes

- ef698d1: Include imports in the main index file
- Updated dependencies [ef698d1]
  - @nl-rvo/css-accordion@1.4.1
  - @nl-rvo/css-action-group@1.5.1
  - @nl-rvo/css-alert@1.7.1
  - @nl-rvo/css-breadcrumbs@1.5.1
  - @nl-rvo/css-button@2.2.1
  - @nl-rvo/css-card@1.9.1
  - @nl-rvo/css-card-experimental@0.4.1
  - @nl-rvo/css-checkbox-filter@1.0.1
  - @nl-rvo/css-counter-badge@1.0.1
  - @nl-rvo/css-data-list@1.4.1
  - @nl-rvo/css-dialog@1.6.1
  - @nl-rvo/css-expandable-content@1.5.1
  - @nl-rvo/css-expandable-table@1.0.1
  - @nl-rvo/css-footer@1.11.1
  - @nl-rvo/css-form-autocomplete@1.0.1
  - @nl-rvo/css-form-checkbox@1.4.1
  - @nl-rvo/css-form-checkbox-group@1.4.1
  - @nl-rvo/css-form-feedback@1.5.1
  - @nl-rvo/css-form-field@1.8.1
  - @nl-rvo/css-form-fieldset@1.7.1
  - @nl-rvo/css-form-file-input@1.0.1
  - @nl-rvo/css-form-layout@1.4.1
  - @nl-rvo/css-form-radio-button@1.5.1
  - @nl-rvo/css-form-radio-button-group@1.4.1
  - @nl-rvo/css-form-select@1.6.1
  - @nl-rvo/css-form-text-input@1.0.1
  - @nl-rvo/css-form-textarea@1.6.1
  - @nl-rvo/css-grid@3.3.1
  - @nl-rvo/css-header@1.5.1
  - @nl-rvo/css-heading@2.4.1
  - @nl-rvo/css-hero@1.8.1
  - @nl-rvo/css-horizontal-rule@1.4.1
  - @nl-rvo/css-icon@1.7.1
  - @nl-rvo/css-image@1.3.1
  - @nl-rvo/css-item-list@1.4.1
  - @nl-rvo/css-layout-flow@1.6.1
  - @nl-rvo/css-link@1.7.1
  - @nl-rvo/css-loader@2.2.1
  - @nl-rvo/css-logo@1.5.1
  - @nl-rvo/css-max-width-layout@1.4.1
  - @nl-rvo/css-menubar@1.7.1
  - @nl-rvo/css-ordered-unordered-list@1.5.1
  - @nl-rvo/css-page-number-navigation@1.6.1
  - @nl-rvo/css-paragraph@1.6.1
  - @nl-rvo/css-progress-tracker@1.4.1
  - @nl-rvo/css-quote@1.2.1
  - @nl-rvo/css-scrollable-content@1.4.1
  - @nl-rvo/css-sidebar-layout@1.4.1
  - @nl-rvo/css-skip-link@1.4.1
  - @nl-rvo/css-status-icon@1.4.1
  - @nl-rvo/css-status-indicator@1.4.1
  - @nl-rvo/css-table@1.10.1
  - @nl-rvo/css-tabs@2.1.1
  - @nl-rvo/css-toggle@1.4.1
  - @nl-rvo/utility-border@1.1.1
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text@1.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 5.0.1

### Patch Changes

- Updated dependencies [74ba609]
  - @nl-rvo/css-checkbox-filter@1.0.0
  - @nl-rvo/css-counter-badge@1.0.0
  - @nl-rvo/css-expandable-table@1.0.0
  - @nl-rvo/css-form-autocomplete@1.0.0
  - @nl-rvo/css-form-file-input@1.0.0
  - @nl-rvo/css-form-text-input@1.0.0
  - @nl-rvo/utility-border@1.1.1
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text@1.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 5.0.0

### Major Changes

- b1b55a0: Updated dependencies to use workspace

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-accordion@1.4.0
  - @nl-rvo/css-action-group@1.5.0
  - @nl-rvo/css-alert@1.7.0
  - @nl-rvo/css-breadcrumbs@1.5.0
  - @nl-rvo/css-button@2.2.0
  - @nl-rvo/css-card@1.9.0
  - @nl-rvo/css-card-experimental@0.4.0
  - @nl-rvo/css-checkbox-filter@3.3.0
  - @nl-rvo/css-counter-badge@1.2.0
  - @nl-rvo/css-data-list@1.4.0
  - @nl-rvo/css-dialog@1.6.0
  - @nl-rvo/css-expandable-content@1.5.0
  - @nl-rvo/css-expandable-table@1.4.0
  - @nl-rvo/css-footer@1.11.0
  - @nl-rvo/css-form-autocomplete@1.6.0
  - @nl-rvo/css-form-checkbox@1.4.0
  - @nl-rvo/css-form-checkbox-group@1.4.0
  - @nl-rvo/css-form-feedback@1.5.0
  - @nl-rvo/css-form-field@1.8.0
  - @nl-rvo/css-form-fieldset@1.7.0
  - @nl-rvo/css-form-file-input@1.4.0
  - @nl-rvo/css-form-layout@1.4.0
  - @nl-rvo/css-form-radio-button@1.5.0
  - @nl-rvo/css-form-radio-button-group@1.4.0
  - @nl-rvo/css-form-select@1.6.0
  - @nl-rvo/css-form-text-input@1.9.0
  - @nl-rvo/css-form-textarea@1.6.0
  - @nl-rvo/css-grid@3.3.0
  - @nl-rvo/css-header@1.5.0
  - @nl-rvo/css-heading@2.4.0
  - @nl-rvo/css-hero@1.8.0
  - @nl-rvo/css-horizontal-rule@1.4.0
  - @nl-rvo/css-icon@1.7.0
  - @nl-rvo/css-image@1.3.0
  - @nl-rvo/css-item-list@1.4.0
  - @nl-rvo/css-layout-flow@1.6.0
  - @nl-rvo/css-link@1.7.0
  - @nl-rvo/css-loader@2.2.0
  - @nl-rvo/css-logo@1.5.0
  - @nl-rvo/css-max-width-layout@1.4.0
  - @nl-rvo/css-menubar@1.7.0
  - @nl-rvo/css-ordered-unordered-list@1.5.0
  - @nl-rvo/css-page-number-navigation@1.6.0
  - @nl-rvo/css-paragraph@1.6.0
  - @nl-rvo/css-progress-tracker@1.4.0
  - @nl-rvo/css-quote@1.2.0
  - @nl-rvo/css-scrollable-content@1.4.0
  - @nl-rvo/css-sidebar-layout@1.4.0
  - @nl-rvo/css-skip-link@1.4.0
  - @nl-rvo/css-status-icon@1.4.0
  - @nl-rvo/css-status-indicator@1.4.0
  - @nl-rvo/css-table@1.10.0
  - @nl-rvo/css-tabs@2.1.0
  - @nl-rvo/css-toggle@1.4.0
  - @nl-rvo/utility-border@1.1.1
  - @nl-rvo/utility-margin@2.1.1
  - @nl-rvo/utility-padding@2.1.1
  - @nl-rvo/utility-text@1.1.1
  - @nl-rvo/utility-text-types@2.1.1

## 4.21.1

### Patch Changes

- 777d441: Updated the display of child text field in Link component

## 4.21.0

### Minor Changes

- 83a85f5: Cleaned up the icon styling

### Patch Changes

- 0e26aa5: Added hover styling to tag icons when they are clickable
- a261cdb: ROOS-385: prevents user selection on checkbox-filter label and links
- 084a230: Ensure package is published with provenance

## 4.20.3

### Patch Changes

- b3806fb: Repair the focus event for text-area and text-input
- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.
- 57730f6: Link component text set in own span section to resolve child html structures

## 4.20.2

### Patch Changes

- 98006c0: ROOS-351: prevents checkbox shrinking

## 4.20.1

### Patch Changes

- c4973ba: Removed min-height for hero image on mobile
- c4973ba: removed min-height from hero image container

## 4.20.0

### Minor Changes

- 914bb25: Refactored the Tabs component.
  Improved accessibility, API clarity, and styling flexibility.
- 5f77e75: Remove styling from heading css that is not used anymore for the component

### Patch Changes

- e9104b7: Added additional styling to Hero component when on mobile

## 4.19.1

### Patch Changes

- eb33fc6: Add new `violet` color option to the hero component.

## 4.19.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 4.18.0

### Minor Changes

- 13f0d9c: Update scss and fix right font for wrapped button insde <th>.
- 8f77b41: New option for image (overlay) lines.
- a8c9e6f: Hero component styling updated to support kind classnames and image-container now has a lined modifier class

### Patch Changes

- cc69b9b: Menu items and submenu items now have similar padding sizes to one another.
- 0d1c470: Added a hover state to the file-selector-button for the File Input Component
- 3b31082: Updated all flex alignment and justify to prefix with flex-
- c780f1e: Aligned TextArea character counter to the left

## 4.17.0

### Minor Changes

- 24190d1: Add size for form-select and form-field-select.

### Patch Changes

- f606906: Delete maxwidth from Checkbox Filter for scalability

## 4.16.0

### Minor Changes

- 5442d67: Updates to several components using `.rvo-` prefix instead of `.utrecht-`. Affect components are:

  - Button
  - Action Group
  - Fieldset
  - Textarea

  Smaller fixes to the following CSS

  - Footer payoff color added
  - Autocomplete placeholder color added

- 09b1d14: Change vertical alignment to `baseline` for `.rvo-table-cell`.
- 3a6a613: Add correct icon before/after margins.

### Patch Changes

- 9b2eeb1: ROOS-282: adds end margin to the grid container to meet current designs

## 4.15.1

### Patch Changes

- 77773e1: ROOS-269: fix dialog content height and made dialog close label configurable

## 4.15.0

### Minor Changes

- 99b3741: Replaced the Heading elements in the Footer with span elements and updated rvo_footer\_\_column-title styling
- ebe26f1: Introduce a new `image` component.
- 70cc0a0: Update dependencies `@utrecht/component-library-css@3.0.1-alpha.22` and `@utrecht/component-library-react@3.0.1-alpha.22` to stable versions `8.0.0` and `4.2.0`.
- 70cc0a0: Replace utrecht-textbox height and width:

  - Replaced fixed height with --utrecht-pointer-target-min-size variable.
  - Removed hardcoded width definitions and replace it with the variable --utrecht-textbox-max-inline-size.

### Patch Changes

- a5bfa65: Added padding to Checkbox Filter input field so the text doesn't overlap the chevron
- 6c8b7fb: mobile menu changes
- 70cc0a0: Remove unused `@utrecht/components` dependency.

## 4.14.0

### Minor Changes

- 1ad7499: Align list item markers (ul li) to the top when list content spans multiple lines.
- cde2fed: Update Label component with new parameters and updated required text
- 1ad7499: Introduce new css variables to modify ul-icon image and before margin for more flexibility.

## 4.13.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 4.12.1

### Patch Changes

- 05af765: Update rollup configuration to export css per component and util file

## 4.12.0

### Minor Changes

- 7e1657d: Improve chevron position for accordion.
- f8b37b0: Improve breadcrumb alignment by adding flex wrap and introduce new CSS variables for better customization.
- 15586ac: Add missing form-textarea component to support `utrecht-textarea` class
- 064091a: Rename position-right and -left to inset-inline-end and -start.
- 6342755: Heading Component code cleaned up. Removed build-in options for icons and link. Rvo-icons are still supported through styling
- e6f04fe: Added `grijs-900` as a color option for the `paragraph` component.
  Introduced new CSS variables (`--rvo-paragraph-color`, etc.) for improved customization.
- c8632e5: Rename dialog drawer-right/left to position-right/left.
  Introduced new CSS variables (`--rvo-dialog-background`, etc.) for improved customization.
- da7c279: Add utilities components and improve index.scss for readability.
- 540d0f8: Changed default card padding to 0.
  Introduced new CSS variables for cards to improve customization.
- ad25307: Remove text-shadow on active menubar\_\_links.

## 4.11.1

### Patch Changes

- d850ddd: border-collapse CSS fix in expandable-table component

## 4.11.0

### Minor Changes

- a0bc5a9: Paramater to make Expandable Content Icon optional and updated css
- 2127a46: improved link rendering and WCAG, added debounced filtering and custom filtering
- de17b9d: Added 48px option to sizes
- 8d7dddf: Table column headers are now buttons and be able to be read and interactived with through screenreaders
- bd606c5: Added 48px as an options for spacing
- 68464fd: Added a new Quote Component

### Patch Changes

- c3a7f35: Fixed typo in Quote component

## 4.10.0

### Minor Changes

- cf7f2bb: Change the color of the --utrecht-heading variable when the inverted mode is active.
- 895c4d9: Add max-width 100% to default utrecht-textbox
- 6e7620a: Add 'overflow-wrap: break-word' to table cells.
- 3725b5d: deleted the grey prop inline with WCAG rules
- 6f2b4c6: Add lichtblauw-150 as a new option for backgroundColor (card component)
- 9775a8c: Tag Styling update with different default color and updated component and scss files
- f12ce99: isPill property added to tag component

### Patch Changes

- 78a7fb2: add a bottom line when hovering on close button
- 23ea461: button css fixes

## 4.9.1

### Patch Changes

- d03ae36: autocomplete css fix and added input classname prop

## 4.9.0

### Minor Changes

- 31b847a: new component autocomplete

### Patch Changes

- 73efb89: Removed zero padding for first and last child menu items.
- a255197: Pagination renamed to Page Number Navigation and updated CSS
- f75e111: Added spacing between button icon and its content
- fec3bba: Updated Feedback components design tokens and CSS
- a9b161f: Added position relative to rov-checkbox\_\_input class

## 4.8.0

### Minor Changes

- 0cffc4f: New experimental expandable table component

### Patch Changes

- aaef5c8: Layout property added to alert so you can showcase an alert as an full page alert

## 4.7.1

### Patch Changes

- 0157ba8: Text Area classes where not properly set in scss file

## 4.7.0

### Minor Changes

- d9727b9: Table columns now have a optional size field allowing for default set widths

### Patch Changes

- d9727b9: Added width 100% to layout types and update linked components using this class

## 4.6.4

### Patch Changes

- 8fcf59c: Added width 100% to layout types and update linked components using this class

## 4.6.3

### Patch Changes

- 22e4bed: Allign textarea remaining character to the right, instead of the left

## 4.6.2

### Patch Changes

- 20cbb12: fix menubar shifts and submenu placement when grid is turned off

## 4.6.1

### Patch Changes

- e353f8e: Styling van Skeleton component toegevoegd aan @nl-rvo/component-library-css

## 4.6.0

### Minor Changes

- 4a66507: Nieuw component genaamd Skeleton loader

## 4.5.10

### Patch Changes

- 82d7db9: Added support to use img as a acceptable param for the hero image.

## 4.5.9

### Patch Changes

- 8ebb0f5: Hover on secondary menu items in footer resolved and remove grid display from secondary footer menu

## 4.5.8

### Patch Changes

- 061c377: Removed position relative from card with link indicator

## 4.5.7

### Patch Changes

- 7a7e91a: Updated Footer component to display as a grid instead of flexbox. Added extra styling to make it usable on smaller screen devices

## 4.5.6

### Patch Changes

- 79d45ab: Unordered list icon has a min-width so it's always displayed over multiple lines

## 4.5.5

### Patch Changes

- 1b40bde: adjusted navigation and html structure

## 4.5.4

### Patch Changes

- 8ad586f: Fixed issue with full-card-link not applying proper styling

## 4.5.3

### Patch Changes

- 5b63cf3: changes background colour for submenu

## 4.5.2

### Patch Changes

- 950ab7e: update menubar and menubar mobile styling issues

## 4.5.1

### Patch Changes

- af62c22: Footer menus support horizontal layout

## 4.5.0

### Minor Changes

- 61b89bc: Updated MenuBar and MobileMenu to support SubMenus properly

## 4.4.4

### Patch Changes

- 185af8a: Issues fixed with Checkbox Filter and Select field

## 4.4.3

### Patch Changes

- 1f2d97b: Breadcrumd alignment set to baseline

## 4.4.2

### Patch Changes

- 4bcd28e: Change height of input and select fields from 45px to 48px

## 4.4.1

### Patch Changes

- 3840c9d: Updated styling issues for the accordion component
- defcc74: Counterbadge updated to implement design tokens

## 4.4.0

### Minor Changes

- 9fffd1e: Create a new component called called Checkbox Filter. Updated icon to support logoblauw color and form-checkbox-group to have a onChange parameter.

## 4.3.0

### Minor Changes

- 6284f7a: Create a new component called called Checkbox Filter. Updated icon to support logoblauw color and form-checkbox-group to have a onChange parameter.

## 4.2.2

### Patch Changes

- 221a118: Import loader css

## 4.2.1

### Patch Changes

- ba6a672: Fixed table header issues and design tokens updated

## 4.2.0

### Minor Changes

- 1dee453: Added a new componont to be used, the loader.

## 4.1.0

### Minor Changes

- 37945cc: Added css for the use of a counter badge

## 4.0.1

### Patch Changes

- e0aff8b: All button types have a underscore added to the hover event

## 4.0.0

### Major Changes

- 6299e11: Added division property and --division variable to use instead of the layout prop

### Minor Changes

- 6299e11: Added individual component CSS files to enable loading of individual components and reduce bundle size
- 6299e11: Added option for 7-12 columns in Grid component

### Patch Changes

- 6299e11: Removed focus outline when selecting a Radio button
- 6299e11: Removed fixed height and added font size to FileInput component

## 3.0.0

### Major Changes

- a498e7d: Added division property and --division variable to use instead of the layout prop

### Minor Changes

- a498e7d: Added individual component CSS files to enable loading of individual components and reduce bundle size
- a498e7d: Added option for 7-12 columns in Grid component

### Patch Changes

- a498e7d: Removed focus outline when selecting a Radio button
- a498e7d: Removed fixed height and added font size to FileInput component

## 2.5.5

### Patch Changes

- 994e9a3: Removed hover underline from full card title link

## 2.5.4

### Patch Changes

- 103e6af: Fixed Dialog border and margin

## 2.5.3

### Patch Changes

- de80995: Moved remaining characters indicator in TextArea to the left
- de80995: Made centered content in max-width-layout optional

## 2.5.2

### Patch Changes

- 7c8114c: Allow for empty pay-off in Footer component

## 2.5.1

### Patch Changes

- 7777c3b: Added native input types

## 2.5.0

### Minor Changes

- 6c75ec9: Improved Table styling

## 2.4.3

### Patch Changes

- 07b0344: Added min-width to max-width-layout to ensure it fits correctly in other layout containers
- 1c0c2da: Made table description optional

## 2.4.2

### Patch Changes

- 8e0a35f: Made table description optional

## 2.4.1

### Patch Changes

- 6451d00: Fixed quaternary color for button

## 2.4.0

### Minor Changes

- 8dd0fe7: Added optional pay-off and secondary menu (first menu columns are now called primary-menu)

### Patch Changes

- 8dd0fe7: Added min-width to icon class to enforce its size

## 2.3.0

### Minor Changes

- c56b5ac: Used a Dialog component in mobile Menubar (so include dialog css when updating)

### Patch Changes

- c56b5ac: Removed title from Dialog component
- c56b5ac: Set default padding of Dialog to 2xl, and only flex content if there is an action group

## 2.2.3

### Patch Changes

- 8fccd6c: Set width of logo wrapper in Header component to 100%
- 8fccd6c: Fixed subitem rendering in mobile Menubar
- c419eb5: Fix link in Card component
- 8fccd6c: Fixed z-index for close button in mobile Menubar

## 2.2.2

### Patch Changes

- f966df8: Set width of logo wrapper in Header component to 100%
- f966df8: Fixed subitem rendering in mobile Menubar

## 2.2.1

### Patch Changes

- bcca9d4: Set width of logo wrapper in Header component to 100%

## 2.2.0

### Minor Changes

- 19e94e5: Added Dialog/modal component

### Patch Changes

- 19e94e5: Fix alignToRight className for Button component (when using it in a ActionGroup)

## 2.1.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 2.0.0

### Major Changes

- e86c11d: Fixed card/hero image src, fixed card image sizes, fixed text/date/time input sizes (xs, sm, md, lg, max), date input prefix+suffix props, fixed optional/required field label margin, added callback for Toggle

## 1.9.0

### Minor Changes

- 217b379: Include .rvo-theme styling by default

## 1.8.0

### Minor Changes

- aa230ad: Added paragraph component

### Patch Changes

- 3962dc6: Added 3xs gap to LayoutFlow
- 3962dc6: Fixed gap property and added 3xs gap to Grid

## 1.7.0

### Minor Changes

- 9b0300b: Added scrollable content component

## 1.6.1

### Patch Changes

- 0a14f60: Added Hero content box as a separate div and class (not h1)

## 1.6.0

### Minor Changes

- fc69881: Added min-height to Header, renamed ButtonGroup to ActionGroup, renamed ExpandableText to ExpandableContent, add aria label to current page in Pagination

## 1.5.0

### Minor Changes

- c76d2fc: Split text/textarea input components into a separate text input component and textarea component

## 1.4.1

### Patch Changes

- 4d9854a: Changed classnames for padding/margin helpers (--sm suffix instead of -sm)

## 1.4.0

### Minor Changes

- 1b33d50: Added Toggle component and helpers for margin and padding

### Patch Changes

- 1b33d50: Added custom margin/padding helpers

## 1.3.1

### Patch Changes

- 71f92dd: 5f65632: Added container queries to Grid

## 1.3.0

### Minor Changes

- b87bcb1: Added Tabs component

## 1.2.0

### Minor Changes

- edb1cab: Added Tab component, several small fixes

## 1.1.0

### Minor Changes

- b9a4080: Add layout options

## 1.0.0

### Minor Changes

- 78106a2: Add Grid and Card component.
