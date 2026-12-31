# @nl-rvo/component-library-react

## 8.2.2

### Patch Changes

- 76b1e09: a11y(progress-tracker): render steps as a list and announce the status of each step

  The progress tracker now renders an `ol` with an `li` per step, so assistive technology announces the number of steps and the position in the list. Steps with a link get an `aria-label` that adds the status after the label, for example "Gebouwen, huidige stap", "Projectgegevens, afgerond" or "Documenten, nog open". The current step also gets `aria-current="step"`. Use the new optional `statusLabels` prop on the progress tracker to translate the status texts, for example to English, or `statusLabel` on a single step to override its text. The look of the tracker does not change.

- d9265aa: a11y(table): announce the sort state to screen readers

  Every column header always had `aria-sort="descending"` unless the column was sorted ascending, so screen readers such as VoiceOver announced a wrong state. Now only the sorted column has `aria-sort`, set to `ascending` or `descending`, and all other columns have none. Columns that are not sortable no longer render a button, and the sort icons are hidden from assistive technology.

- 49d8fe5: Update imports and removed unnecessary code
- Updated dependencies [c55a387]
- Updated dependencies [76b1e09]
- Updated dependencies [d9265aa]
- Updated dependencies [2c2b504]
- Updated dependencies [49d8fe5]
  - @nl-rvo/react-timeline@0.1.0
  - @nl-rvo/react-progress-tracker@1.0.6
  - @nl-rvo/component-library-css@5.2.2
  - @nl-rvo/react-table@1.0.3
  - @nl-rvo/react-tabs@2.0.0
  - @nl-rvo/react-accordion@1.0.6
  - @nl-rvo/react-footer@1.0.7
  - @nl-rvo/react-form-field@1.0.7
  - @nl-rvo/react-form-textarea@1.0.5
  - @nl-rvo/react-heading@1.0.5
  - @nl-rvo/react-icon@1.0.4
  - @nl-rvo/react-link@1.0.6
  - @nl-rvo/react-max-width-layout@1.0.4
  - @nl-rvo/react-menubar@1.1.1
  - @nl-rvo/react-checkbox-filter@1.0.7
  - @nl-rvo/react-card-experimental@1.0.6
  - @nl-rvo/react-card@1.0.6
  - @nl-rvo/react-hero@1.0.5
  - @nl-rvo/react-breadcrumbs@1.0.6
  - @nl-rvo/react-button@1.0.6
  - @nl-rvo/react-expandable-content@1.0.4
  - @nl-rvo/react-expandable-table@1.0.7
  - @nl-rvo/react-loader@1.0.6
  - @nl-rvo/react-tag@1.0.4
  - @nl-rvo/react-toggle@1.0.5
  - @nl-rvo/react-form-autocomplete@1.0.7
  - @nl-rvo/react-logo@1.0.6
  - @nl-rvo/react-page-number-navigation@1.0.6
  - @nl-rvo/react-skip-link@1.0.6
  - @nl-rvo/react-action-group@1.0.6
  - @nl-rvo/react-alert@1.0.7
  - @nl-rvo/react-dialog@1.0.6
  - @nl-rvo/react-header@1.0.6

## 8.2.1

### Patch Changes

- 5eb29fd: style(button, alert): use lintblauw for the subtle button and show the word "Sluiten" on the alert close button

  The subtle button is now lintblauw instead of donkerblauw and no longer has a white background. The alert close button no longer overrides the icon colour and shows the text "Sluiten" next to the icon. Use the new optional `closeButtonLabel` prop to translate the text.

- d36e198: Dependency updates
- Updated dependencies [5eb29fd]
- Updated dependencies [d36e198]
  - @nl-rvo/react-alert@1.0.6
  - @nl-rvo/component-library-css@5.2.1
  - @nl-rvo/react-footer@1.0.6

## 8.2.0

### Minor Changes

- 55ed806: feat(menubar): bring back the active state of a menu item

  The menu item for the current page had no visible state since a fix in May 2025, so users could not see where they were. A menu item now accepts `active`. It gets an underline of 1px that becomes 2px on hover and focus, and the link gets `aria-current="page"` so screen readers announce it too. The hover and focus thickness now come from component tokens and the unused `topnav.item.active.font-weight` token is replaced by `topnav.item.active.text-decoration` and `topnav.item.active.text-decoration-thickness`.

### Patch Changes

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
- Updated dependencies [0f6f4bb]
- Updated dependencies [6f4a666]
- Updated dependencies [d98d6a8]
- Updated dependencies [8283147]
  - @nl-rvo/react-menubar@1.1.0
  - @nl-rvo/component-library-css@5.2.0
  - @nl-rvo/react-form-fieldset@1.1.1
  - @nl-rvo/react-form-radio-button@1.0.4
  - @nl-rvo/react-form-select@1.0.3
  - @nl-rvo/react-form-text-input@1.0.4
  - @nl-rvo/react-form-textarea@1.0.4
  - @nl-rvo/react-heading@1.0.4
  - @nl-rvo/react-icon@1.0.3
  - @nl-rvo/react-accordion@1.0.5
  - @nl-rvo/react-alert@1.0.5
  - @nl-rvo/react-button@1.0.5
  - @nl-rvo/react-link@1.0.5
  - @nl-rvo/react-form-feedback@1.0.4
  - @nl-rvo/react-ordered-unordered-list@1.0.4
  - @nl-rvo/react-form-field@1.0.6
  - @nl-rvo/react-form-radio-button-group@1.0.4
  - @nl-rvo/react-form-autocomplete@1.0.6
  - @nl-rvo/react-card-experimental@1.0.5
  - @nl-rvo/react-card@1.0.5
  - @nl-rvo/react-hero@1.0.4
  - @nl-rvo/react-breadcrumbs@1.0.5
  - @nl-rvo/react-checkbox-filter@1.0.6
  - @nl-rvo/react-expandable-content@1.0.3
  - @nl-rvo/react-expandable-table@1.0.6
  - @nl-rvo/react-loader@1.0.5
  - @nl-rvo/react-tag@1.0.3
  - @nl-rvo/react-toggle@1.0.4
  - @nl-rvo/react-action-group@1.0.5
  - @nl-rvo/react-dialog@1.0.5
  - @nl-rvo/react-footer@1.0.5
  - @nl-rvo/react-logo@1.0.5
  - @nl-rvo/react-page-number-navigation@1.0.5
  - @nl-rvo/react-progress-tracker@1.0.5
  - @nl-rvo/react-skip-link@1.0.5
  - @nl-rvo/react-header@1.0.5

## 8.1.0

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

- bf30113: [WCAG] Make sure titles in footer are actual headings
- 837ee8f: fix(link): restore underline on hover and focus for links inside block containers

  Since the architecture refactor `.rvo-link__text` used `display: inline-flex`. An atomic inline box does not inherit `text-decoration` from its parent, so links whose anchor is `display: block` (for example the card title link with `fullCardLink`) lost their underline on hover and focus. The text wrapper is a block-level flex container again, as it was before the refactor.

- b516c70: fix(logo): keep the logo title link in its rest state after a mouse click and show a 2px underline on keyboard focus plus hover

  After a mouse click the title link kept `:focus` and showed the thick black focus underline. It now looks like the rest state again. When the link has keyboard focus and is hovered, the underline stays visible at the hover thickness instead of disappearing.

- 443bf97: Add a proper label to the CheckboxFilter and link it to its CheckboxGroup
  Properly link label to text input within CheckboxFilter
  Configure aria-live/aria-controls relations between text input and CheckboxGroup within CheckboxFilter
- be7d61a: refactor(tabs): use component tokens for sizes and remove var fallbacks

  The tabs SCSS referenced common tokens directly for the sm, md and lg sizes and used invalid fallback values in `var()`. Added the component tokens `--rvo-tabs-sm-*`, `--rvo-tabs-md-*` and `--rvo-tabs-lg-*` for font size and gap, which reference the common tokens, and removed all fallbacks. Visual output is unchanged.

- 8a4ae9a: fix(button, link): reduce icon-text gap from 12px to 8px

  The gap between icon and adjacent text in the button and link components has been reduced from `--rvo-space-sm` (12px) to `--rvo-space-xs` (8px). This applies to all button variants with icons and to link elements using `.rvo-link__text` or `.rvo-link--with-icon`.

- 1400da9: fix(progress-tracker): use the link component states for step links

  The step links of the progress tracker overrode the underline with a custom `text-decoration` rule, which reset the underline thickness on hover and focus. The step links now use the `noUnderline` option of the link component, so hover and focus look the same as the link component: an underline of 2px on hover and 4px on focus. The links still have no underline in the rest state.

- Updated dependencies [5961895]
- Updated dependencies [bf30113]
- Updated dependencies [837ee8f]
- Updated dependencies [38d8844]
- Updated dependencies [b516c70]
- Updated dependencies [443bf97]
- Updated dependencies [be7d61a]
- Updated dependencies [3c94570]
- Updated dependencies [8a4ae9a]
- Updated dependencies [1400da9]
  - @nl-rvo/component-library-css@5.1.0
  - @nl-rvo/react-footer@1.0.4
  - @nl-rvo/react-form-field@1.0.5
  - @nl-rvo/react-form-fieldset@1.1.0
  - @nl-rvo/react-checkbox-filter@1.0.5
  - @nl-rvo/react-form-checkbox-group@1.0.4
  - @nl-rvo/react-progress-tracker@1.0.4
  - @nl-rvo/react-page-number-navigation@1.0.4
  - @nl-rvo/react-link@1.0.4
  - @nl-rvo/react-logo@1.0.4
  - @nl-rvo/react-tabs@1.0.3
  - @nl-rvo/react-button@1.0.4
  - @nl-rvo/react-accordion@1.0.4
  - @nl-rvo/react-breadcrumbs@1.0.4
  - @nl-rvo/react-card-experimental@1.0.4
  - @nl-rvo/react-card@1.0.4
  - @nl-rvo/react-form-autocomplete@1.0.5
  - @nl-rvo/react-menubar@1.0.4
  - @nl-rvo/react-skip-link@1.0.4
  - @nl-rvo/react-header@1.0.4
  - @nl-rvo/react-action-group@1.0.4
  - @nl-rvo/react-alert@1.0.4
  - @nl-rvo/react-dialog@1.0.4
  - @nl-rvo/react-expandable-table@1.0.5
  - @nl-rvo/react-loader@1.0.4

## 8.0.4

### Patch Changes

- d0debaf: fix(button, link): replace focus ring with underline, align hover/focus styles

  All button variants now show a 4px underline on focus instead of the Utrecht focus ring. Solid variants (primary, secondary, quaternary, warning) use their existing text color for the underline. Subtle, tertiary, and warning-subtle keep their base colors (donkerblauw, hemelblauw, rood) on focus and when hovering a focused button. Hover also adds a 2px underline for all variants without changing background or text color.

  The link component now uses a text-underline-offset of 25% at all states (base, hover, active, focus). This ensures the underline remains visible even with descender-heavy text — without sufficient offset the line was hidden behind characters like g, j, and y.

- 1bbc261: Call-to-action link icons now follow the call-to-action text color (white for the default variant, violet for the outline variant) when no `iconColor` is set. Other links keep their existing icon color behaviour.
- 0d60d9a: fix(form-feedback): use correct icon color for error state

  The error icon was always rendered with the warning class (`rvo-status-icon-waarschuwing`), causing it to appear yellow. Removed the hardcoded className so StatusIcon applies `rvo-status-icon-foutmelding` automatically based on its type prop, rendering the icon in red as intended.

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

- 8af4738: Removed main, module and types in added exports. Roll up configuration updated to inject missing css
- Updated dependencies [d0debaf]
- Updated dependencies [1bbc261]
- Updated dependencies [0d60d9a]
- Updated dependencies [8af4738]
- Updated dependencies [8af4738]
- Updated dependencies [fc941a9]
- Updated dependencies [b56f374]
- Updated dependencies [a3e14e9]
- Updated dependencies [e52e9fd]
- Updated dependencies [5fc9b29]
- Updated dependencies [7b42029]
  - @nl-rvo/component-library-css@5.0.3
  - @nl-rvo/react-link@1.0.3
  - @nl-rvo/react-form-feedback@1.0.3
  - @nl-rvo/react-alert@1.0.3
  - @nl-rvo/react-card@1.0.3
  - @nl-rvo/react-card-experimental@1.0.3
  - @nl-rvo/react-data-list@1.0.3
  - @nl-rvo/react-footer@1.0.3
  - @nl-rvo/react-form-field@1.0.4
  - @nl-rvo/react-form-layout@1.0.3
  - @nl-rvo/react-heading@1.0.3
  - @nl-rvo/react-hero@1.0.3
  - @nl-rvo/react-item-list@1.0.3
  - @nl-rvo/react-layout-flow@1.0.3
  - @nl-rvo/react-max-width-layout@1.0.3
  - @nl-rvo/react-ordered-unordered-list@1.0.3
  - @nl-rvo/react-paragraph@1.0.3
  - @nl-rvo/react-quote@1.0.3
  - @nl-rvo/react-scrollable-content@1.0.3
  - @nl-rvo/react-sidebar-layout@1.0.3
  - @nl-rvo/react-toggle@1.0.3
  - @nl-rvo/react-menubar@1.0.3
  - @nl-rvo/react-logo@1.0.3
  - @nl-rvo/react-form-textarea@1.0.3
  - @nl-rvo/react-button@1.0.3
  - @nl-rvo/react-breadcrumbs@1.0.3
  - @nl-rvo/react-checkbox-filter@1.0.4
  - @nl-rvo/react-form-autocomplete@1.0.4
  - @nl-rvo/react-page-number-navigation@1.0.3
  - @nl-rvo/react-progress-tracker@1.0.3
  - @nl-rvo/react-skip-link@1.0.3
  - @nl-rvo/react-accordion@1.0.3
  - @nl-rvo/react-form-checkbox@1.0.3
  - @nl-rvo/react-form-radio-button@1.0.3
  - @nl-rvo/react-header@1.0.3
  - @nl-rvo/react-action-group@1.0.3
  - @nl-rvo/react-dialog@1.0.3
  - @nl-rvo/react-expandable-table@1.0.4
  - @nl-rvo/react-loader@1.0.3
  - @nl-rvo/react-form-checkbox-group@1.0.3
  - @nl-rvo/react-form-radio-button-group@1.0.3

## 8.0.3

### Patch Changes

- ef698d1: Added missing missing interfaces to the be exported
- Updated dependencies [ef698d1]
- Updated dependencies [ef698d1]
  - @nl-rvo/component-library-css@5.0.2
  - @nl-rvo/react-accordion@1.0.2
  - @nl-rvo/react-action-group@1.0.2
  - @nl-rvo/react-alert@1.0.2
  - @nl-rvo/react-breadcrumbs@1.0.2
  - @nl-rvo/react-button@1.0.2
  - @nl-rvo/react-card@1.0.2
  - @nl-rvo/react-card-experimental@1.0.2
  - @nl-rvo/react-checkbox-filter@1.0.3
  - @nl-rvo/react-counter-badge@1.0.3
  - @nl-rvo/react-data-list@1.0.2
  - @nl-rvo/react-dialog@1.0.2
  - @nl-rvo/react-expandable-content@1.0.2
  - @nl-rvo/react-expandable-table@1.0.3
  - @nl-rvo/react-favicon@1.0.2
  - @nl-rvo/react-footer@1.0.2
  - @nl-rvo/react-form-autocomplete@1.0.3
  - @nl-rvo/react-form-checkbox@1.0.2
  - @nl-rvo/react-form-checkbox-group@1.0.2
  - @nl-rvo/react-form-feedback@1.0.2
  - @nl-rvo/react-form-field@1.0.3
  - @nl-rvo/react-form-fieldset@1.0.2
  - @nl-rvo/react-form-file-input@1.0.3
  - @nl-rvo/react-form-layout@1.0.2
  - @nl-rvo/react-form-radio-button@1.0.2
  - @nl-rvo/react-form-radio-button-group@1.0.2
  - @nl-rvo/react-form-select@1.0.2
  - @nl-rvo/react-form-text-input@1.0.3
  - @nl-rvo/react-form-textarea@1.0.2
  - @nl-rvo/react-grid@1.0.2
  - @nl-rvo/react-header@1.0.2
  - @nl-rvo/react-heading@1.0.2
  - @nl-rvo/react-hero@1.0.2
  - @nl-rvo/react-horizontal-rule@1.0.2
  - @nl-rvo/react-icon@1.0.2
  - @nl-rvo/react-image@1.0.2
  - @nl-rvo/react-item-list@1.0.2
  - @nl-rvo/react-layout-flow@1.0.2
  - @nl-rvo/react-link@1.0.2
  - @nl-rvo/react-loader@1.0.2
  - @nl-rvo/react-logo@1.0.2
  - @nl-rvo/react-max-width-layout@1.0.2
  - @nl-rvo/react-menubar@1.0.2
  - @nl-rvo/react-ordered-unordered-list@1.0.2
  - @nl-rvo/react-page-number-navigation@1.0.2
  - @nl-rvo/react-paragraph@1.0.2
  - @nl-rvo/react-progress-tracker@1.0.2
  - @nl-rvo/react-quote@1.0.2
  - @nl-rvo/react-scrollable-content@1.0.2
  - @nl-rvo/react-sidebar-layout@1.0.2
  - @nl-rvo/react-skeleton@1.0.3
  - @nl-rvo/react-skip-link@1.0.2
  - @nl-rvo/react-status-icon@1.0.2
  - @nl-rvo/react-status-indicator@1.0.2
  - @nl-rvo/react-table@1.0.2
  - @nl-rvo/react-tabs@1.0.2
  - @nl-rvo/react-tag@1.0.2
  - @nl-rvo/react-toggle@1.0.2

## 8.0.2

### Patch Changes

- Updated dependencies [6ba10cb]
  - @nl-rvo/react-accordion@1.0.1
  - @nl-rvo/react-action-group@1.0.1
  - @nl-rvo/react-alert@1.0.1
  - @nl-rvo/react-breadcrumbs@1.0.1
  - @nl-rvo/react-button@1.0.1
  - @nl-rvo/react-card@1.0.1
  - @nl-rvo/react-card-experimental@1.0.1
  - @nl-rvo/react-checkbox-filter@1.0.2
  - @nl-rvo/react-counter-badge@1.0.2
  - @nl-rvo/react-data-list@1.0.1
  - @nl-rvo/react-dialog@1.0.1
  - @nl-rvo/react-expandable-content@1.0.1
  - @nl-rvo/react-expandable-table@1.0.2
  - @nl-rvo/react-favicon@1.0.1
  - @nl-rvo/react-footer@1.0.1
  - @nl-rvo/react-form-autocomplete@1.0.2
  - @nl-rvo/react-form-checkbox@1.0.1
  - @nl-rvo/react-form-checkbox-group@1.0.1
  - @nl-rvo/react-form-feedback@1.0.1
  - @nl-rvo/react-form-field@1.0.2
  - @nl-rvo/react-form-fieldset@1.0.1
  - @nl-rvo/react-form-file-input@1.0.2
  - @nl-rvo/react-form-layout@1.0.1
  - @nl-rvo/react-form-radio-button@1.0.1
  - @nl-rvo/react-form-radio-button-group@1.0.1
  - @nl-rvo/react-form-select@1.0.1
  - @nl-rvo/react-form-text-input@1.0.2
  - @nl-rvo/react-form-textarea@1.0.1
  - @nl-rvo/react-grid@1.0.1
  - @nl-rvo/react-header@1.0.1
  - @nl-rvo/react-heading@1.0.1
  - @nl-rvo/react-hero@1.0.1
  - @nl-rvo/react-horizontal-rule@1.0.1
  - @nl-rvo/react-icon@1.0.1
  - @nl-rvo/react-image@1.0.1
  - @nl-rvo/react-item-list@1.0.1
  - @nl-rvo/react-layout-flow@1.0.1
  - @nl-rvo/react-link@1.0.1
  - @nl-rvo/react-loader@1.0.1
  - @nl-rvo/react-logo@1.0.1
  - @nl-rvo/react-max-width-layout@1.0.1
  - @nl-rvo/react-menubar@1.0.1
  - @nl-rvo/react-ordered-unordered-list@1.0.1
  - @nl-rvo/react-page-number-navigation@1.0.1
  - @nl-rvo/react-paragraph@1.0.1
  - @nl-rvo/react-progress-tracker@1.0.1
  - @nl-rvo/react-quote@1.0.1
  - @nl-rvo/react-scrollable-content@1.0.1
  - @nl-rvo/react-sidebar-layout@1.0.1
  - @nl-rvo/react-skeleton@1.0.2
  - @nl-rvo/react-skip-link@1.0.1
  - @nl-rvo/react-status-icon@1.0.1
  - @nl-rvo/react-status-indicator@1.0.1
  - @nl-rvo/react-table@1.0.1
  - @nl-rvo/react-tabs@1.0.1
  - @nl-rvo/react-tag@1.0.1
  - @nl-rvo/react-toggle@1.0.1

## 8.0.1

### Patch Changes

- @nl-rvo/react-checkbox-filter@1.0.1
  - @nl-rvo/component-library-css@5.0.1
  - @nl-rvo/react-counter-badge@1.0.1
  - @nl-rvo/react-expandable-table@1.0.1
  - @nl-rvo/react-form-autocomplete@1.0.1
  - @nl-rvo/react-form-file-input@1.0.1
  - @nl-rvo/react-form-text-input@1.0.1
  - @nl-rvo/react-skeleton@1.0.1
  - @nl-rvo/react-form-field@1.0.1

## 8.0.0

### Major Changes

- b1b55a0: Move react package outside to each their own react package and updated the dependencies. Exported each react package and interfaces in index.ts

### Patch Changes

- Updated dependencies [b1b55a0]
- Updated dependencies [b1b55a0]
  - @nl-rvo/react-accordion@1.0.0
  - @nl-rvo/react-action-group@1.0.0
  - @nl-rvo/react-alert@1.0.0
  - @nl-rvo/react-breadcrumbs@1.0.0
  - @nl-rvo/react-button@1.0.0
  - @nl-rvo/react-card@1.0.0
  - @nl-rvo/react-card-experimental@1.0.0
  - @nl-rvo/react-checkbox-filter@1.0.0
  - @nl-rvo/react-counter-badge@1.0.0
  - @nl-rvo/react-data-list@1.0.0
  - @nl-rvo/react-dialog@1.0.0
  - @nl-rvo/react-expandable-content@1.0.0
  - @nl-rvo/react-expandable-table@1.0.0
  - @nl-rvo/react-favicon@1.0.0
  - @nl-rvo/react-footer@1.0.0
  - @nl-rvo/react-form-autocomplete@1.0.0
  - @nl-rvo/react-form-checkbox@1.0.0
  - @nl-rvo/react-form-checkbox-group@1.0.0
  - @nl-rvo/react-form-feedback@1.0.0
  - @nl-rvo/react-form-field@1.0.0
  - @nl-rvo/react-form-fieldset@1.0.0
  - @nl-rvo/react-form-file-input@1.0.0
  - @nl-rvo/react-form-layout@1.0.0
  - @nl-rvo/react-form-radio-button@1.0.0
  - @nl-rvo/react-form-radio-button-group@1.0.0
  - @nl-rvo/react-form-select@1.0.0
  - @nl-rvo/react-form-text-input@1.0.0
  - @nl-rvo/react-form-textarea@1.0.0
  - @nl-rvo/react-grid@1.0.0
  - @nl-rvo/react-header@1.0.0
  - @nl-rvo/react-heading@1.0.0
  - @nl-rvo/react-hero@1.0.0
  - @nl-rvo/react-horizontal-rule@1.0.0
  - @nl-rvo/react-icon@1.0.0
  - @nl-rvo/react-image@1.0.0
  - @nl-rvo/react-item-list@1.0.0
  - @nl-rvo/react-layout-flow@1.0.0
  - @nl-rvo/react-link@1.0.0
  - @nl-rvo/react-loader@1.0.0
  - @nl-rvo/react-logo@1.0.0
  - @nl-rvo/react-max-width-layout@1.0.0
  - @nl-rvo/react-menubar@1.0.0
  - @nl-rvo/react-ordered-unordered-list@1.0.0
  - @nl-rvo/react-page-number-navigation@1.0.0
  - @nl-rvo/react-paragraph@1.0.0
  - @nl-rvo/react-progress-tracker@1.0.0
  - @nl-rvo/react-quote@1.0.0
  - @nl-rvo/react-scrollable-content@1.0.0
  - @nl-rvo/react-sidebar-layout@1.0.0
  - @nl-rvo/react-skeleton@1.0.0
  - @nl-rvo/react-skip-link@1.0.0
  - @nl-rvo/react-status-icon@1.0.0
  - @nl-rvo/react-status-indicator@1.0.0
  - @nl-rvo/react-table@1.0.0
  - @nl-rvo/react-tabs@1.0.0
  - @nl-rvo/react-tag@1.0.0
  - @nl-rvo/react-toggle@1.0.0
  - @nl-rvo/component-library-css@5.0.0

## 7.2.4

### Patch Changes

- ee6a68c: Wire up radio button form field onChange event handler as this was not firing.
- 70f6b5f: Update next package
- e9ef41a: Do not show ellipses in page number navigation when not needed

## 7.2.3

### Patch Changes

- 7c308f4: ROOS-387: properly forwarding LinkComponent prop to SubMenu component
- d7c8470: Update IRadioButtonProps to use ComponentPropsWithoutRef

## 7.2.2

### Patch Changes

- 8c918a2: Fix icon size regression in `MenuBarItem`: with `size="lg"`, the icon was incorrectly rendered at 16px (md) instead of 18px (lg), because `Link`'s `iconSize` prop did not support `lg`. `iconSize` now also accepts `lg`.

## 7.2.1

### Patch Changes

- e2529af: Reintroduced icon names as classes to work with generated css in assets
- 777d441: Updated the display of child text field in Link component
- Updated dependencies [777d441]
  - @nl-rvo/component-library-css@4.21.1

## 7.2.0

### Minor Changes

- 6089743: All icons are now decorative by default (WCAG SC 1.1.1). The icon `<span>` now always renders with `aria-hidden="true"`. The `ariaLabel` prop on `Icon` and `iconAriaLabel` on `Button` and `Link` are deprecated and will be removed in a future major release.
- 0e26aa5: When and onClick is added to the Tag with an icon, the click event is added to the icon instead of the Tag Component
- 7a0c916: feat(logo): add `linkTitle` prop to set title attribute on logo link
- 6051320: ROOS-264: renamed content prop to children, moved defaultArgs to storybook and removed UX-Pin file
- bcc44ec: Removed link behaviour from Header component to Logo component and fixed logo link focus state.
- c6093de: ROOS-349: refactor Link component, moved defaultArgs to storybook components

### Patch Changes

- 109cbfa: fix(menubar-mobile): set aria-label of the menu dialog to "Menu"
- 6d7d0ed: Add aria-expanded to mobile menu toggle button

  - Communicate open/closed state of the mobile menu to assistive technologies

- 40f109b: fix(menubar): fix icon-text alignment in MenuBarItem by using Link's showIcon prop
- 83a85f5: Implemented the updated Icon component
- 1bd0906: ROOS-387: adds LinkComponent prop forwarding to MenuBar and MobileMenu
- a261cdb: ROOS-385: prevents user selection on checkbox-filter label and links
- ac29549: Improve focus visibility and add focus trap to mobile menu

  - Add focus state to mobile menu toggle button
  - Add focus state to mobile menu links
  - Add focus state to dialog close button
  - Add focus trap to dialog component
  - Add `--rvo-mobile-menu-toggle-focus-color` design token
  - Add `--rvo-mobile-menu-item-link-focus-color` design token
  - Add `--rvo-focus-color` common design token

- 084a230: Ensure package is published with provenance
- Updated dependencies [0e26aa5]
- Updated dependencies [a261cdb]
- Updated dependencies [084a230]
- Updated dependencies [83a85f5]
  - @nl-rvo/component-library-css@4.21.0
  - @nl-rvo/css-card-experimental@0.3.2

## 7.1.3

### Patch Changes

- c90f541: Dialog close button now uses the default subtle button variant without dialog-specific CSS classes. This restores the button's default padding (`padding-inline-end` and `padding-block-start`), which changes the position of the close button.
- b3806fb: Repair the focus event for text-area and text-input
- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.
- 57730f6: Link component text set in own span section to resolve child html structures
- Updated dependencies [b3806fb]
- Updated dependencies [93fdefc]
- Updated dependencies [57730f6]
  - @nl-rvo/component-library-css@4.20.3
  - @nl-rvo/css-card-experimental@0.3.1

## 7.1.2

### Patch Changes

- 98006c0: ROOS-351: prevents checkbox shrinking
- e326332: Added focus states to mobile menu toggle button and links.
- Updated dependencies [98006c0]
  - @nl-rvo/component-library-css@4.20.2

## 7.1.1

### Patch Changes

- c4973ba: Removed min-height for hero image on mobile
- c4973ba: removed min-height from hero image container
- Updated dependencies [c4973ba]
- Updated dependencies [c4973ba]
  - @nl-rvo/component-library-css@4.20.1

## 7.1.0

### Minor Changes

- 5f77e75: Update Heading component so html strutures inside of content to be properly handled
- 914bb25: Refactored the Tabs component.
  Improved accessibility, API clarity, and styling flexibility.

### Patch Changes

- 34bcb9f: Change the alert background color from rood-300 to rood-150
- e9104b7: Added additional styling to Hero component when on mobile
- Updated dependencies [914bb25]
- Updated dependencies [5f77e75]
- Updated dependencies [e9104b7]
  - @nl-rvo/component-library-css@4.20.0

## 7.0.3

### Patch Changes

- f64662b: ROOS-330: prevents conditional render of react hooks
- fae5a62: ROOS-330: added overridable labels for i18n purposes

## 7.0.2

### Patch Changes

- 058a2ed: Change types path

## 7.0.1

### Patch Changes

- 2ed4a39: Add new `violet` color option to the hero component.
- c49b651: Refactor Storybook argTypes location

  Move all argTypes from `component-library-react` to
  `components/<component-name>/stories/argtypes.ts` so each component
  maintains its own Storybook argTypes configuration.

- Updated dependencies [eb33fc6]
  - @nl-rvo/component-library-css@4.19.1

## 7.0.0

### Major Changes

- fa36e07: - Replaced `.scss` imports with `.css` imports.
  - Separated component styles from shared CSS components.
  - Removed Sass from `package.json`.
  - Updated `ThemeProvider` to use `.css` instead of `.scss`.
  - Modified Rollup config to emit CSS files into the correct output folder.

### Patch Changes

- Updated dependencies [fa36e07]
  - @nl-rvo/component-library-css@4.19.0
  - @nl-rvo/css-card-experimental@0.3.0

## 6.2.0

### Minor Changes

- 8f77b41: New option for image (overlay) lines.
- a8c9e6f: Updated Hero component with the support of the kind and showLine parameter
- 8b8710c: Update page number navigation: always show 5 items from page 1 and 5 items before the last page (with ellipses between ranges when needed).

### Patch Changes

- cc69b9b: Menu items and submenu items now have similar padding sizes to one another.
- 8e4ad8b: Update Button component with type parameter
- 0d1c470: Added a hover state to the file-selector-button for the File Input Component
- 3b31082: Updated all flex alignment and justify to prefix with flex-
- c780f1e: Aligned TextArea character counter to the left

## 6.1.0

### Minor Changes

- fac57b8: Make image required and enable the props: fetchPriority, width, height, loading, sizes and srcSet.
- 24190d1: Add size for form-select and form-field-select.

### Patch Changes

- f606906: Checkbox filters have a new parameter to initialize closed if needed f.e. mobile users
- 961dc70: Update placeholder text.

## 6.0.0

### Major Changes

- 5442d67: Added Support for React 19.

  Removed third party component imports from the following Components:

  - Action Group
  - Button
  - Datalist
  - Footer
  - Form Feedback
  - Form Field
  - Form Fieldset
  - Form Textarea
  - Form Textinput

### Minor Changes

- ebc334a: Version bump for babel dependencies
- 669bc7f: Modify icon names for button component, replace spaces for hyphens.
- 00a912a: Remove content option for hero component.

### Patch Changes

- 9b2eeb1: ROOS-282: adds end margin to the grid container to meet current designs

## 5.10.2

### Patch Changes

- 77773e1: ROOS-269: fix dialog content height and made dialog close label configurable

## 5.10.1

### Patch Changes

- 5f0f46a: Card Component padding default is changes from none to md

## 5.10.0

### Minor Changes

- 70cc0a0: Update `react` and `react-dom` to `18.3.1`
- 99b3741: Replaced the Heading elements in the Footer with span elements and updated rvo_footer\_\_column-title styling
- ebe26f1: Introduce a new `image` component.
- 70cc0a0: Update dependencies `@utrecht/component-library-css@3.0.1-alpha.22` and `@utrecht/component-library-react@3.0.1-alpha.22` to stable versions `8.0.0` and `4.2.0`.
- 70cc0a0: Replace utrecht-textbox height and width:

  - Replaced fixed height with --utrecht-pointer-target-min-size variable.
  - Removed hardcoded width definitions and replace it with the variable --utrecht-textbox-max-inline-size.

### Patch Changes

- 70cc0a0: Patch `next` version to `14.2.33`
- a5bfa65: Added padding to Checkbox Filter input field so the text doesn't overlap the chevron
- 6c8b7fb: mobile menu changes
- 26edcb3: ROOS-254: Forwards HTMLAttributes to root element for components that did not already implement this
- 70cc0a0: Remove unused `@utrecht/components` dependency.
- ebe26f1: Update autoprefixer and sass-embedded.
- 0b89c27: Removed placeholder field from Checkbox Filter Component

## 5.9.0

### Minor Changes

- 1ad7499: Align list item markers (ul li) to the top when list content spans multiple lines.
- cde2fed: Update Label component with new parameters and updated required text
- 1ad7499: Introduce new css variables to modify ul-icon image and before margin for more flexibility.

## 5.8.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 5.7.1

### Patch Changes

- 05af765: Update css rollup

## 5.7.0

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
- da7c279: Add the utilities components to the themeProvide and removed the helper components.
- 540d0f8: Changed default card padding to 0.
  Introduced new CSS variables for cards to improve customization.
- ad25307: Remove text-shadow on active menubar\_\_links.

## 5.6.1

### Patch Changes

- d850ddd: border-collapse CSS fix in expandable-table component

## 5.6.0

### Minor Changes

- a0bc5a9: Paramater to make Expandable Content Icon optional and updated css
- 2127a46: improved link rendering and WCAG, added debounced filtering and custom filtering
- de17b9d: Added 48px option to sizes
- 8d7dddf: Table column headers are now buttons and be able to be read and interactived with through screenreaders
- bd606c5: Added 48px as an options for spacing
- 68464fd: Added a new Quote Component

### Patch Changes

- c3a7f35: Fixed typo in Quote component

## 5.5.0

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
- e905264: ROOS-140: Card no longer has a default title
- 23ea461: button css fixes

## 5.4.2

### Patch Changes

- e24ffcf: adjustmnent in ordered and unordered list component props
- d03ae36: autocomplete css fix and added input classname prop

## 5.4.1

### Patch Changes

- 9c2fbd9: Fixes relying on DOMParser to prevent hydration issues

## 5.4.0

### Minor Changes

- 6318a72: extended Card with headingProps, linksProps, layout and inlineImage to better meet design requirements

### Patch Changes

- 796b8b6: ROOS-87: fixes fullCardLink prop

## 5.3.0

### Minor Changes

- 31b847a: new component autocomplete

### Patch Changes

- 73efb89: Removed zero padding for first and last child menu items.
- b4affb0: Forwards className prop to Grid component
- 78ca3b4: allow text- and date-input component to handle controlled and uncontrolled scenarios
- a255197: Pagination renamed to Page Number Navigation and updated CSS
- a6541cb: Renamed Layout parameter to maxWidth for Alert Component
- f75e111: Added spacing between button icon and its content
- fec3bba: Updated Feedback components design tokens and CSS
- a9b161f: Added position relative to rov-checkbox\_\_input class

## 5.2.0

### Minor Changes

- a8cd259: Mobile menu code cleanup and splitting of menu items

### Patch Changes

- 9f3ff4d: pagination now has className prop and html atrributes props forwarded to the root element
- 6e5a78b: adds an inputFieldLabel prop for the text input field + fix UX where the user cannot remove client side filtering value because of missing text field

## 5.1.0

### Minor Changes

- a0061d6: Allow for client side navigation via LinkComponent prop on Link and Card and added CardExperimental compound component

### Patch Changes

- 88c844c: allow the content prop to contain react nodes instead of strings
- 5a08db9: derives checkbox state from specified options and using parent state as single source of thruth

## 5.0.1

### Patch Changes

- cd3906b: Revert rollup config

## 5.0.0

### Major Changes

- c95cf1b: CSS is now working when importing an React Component.

## 4.9.0

### Minor Changes

- 0cffc4f: New experimental expandable table component
- ca618f4: The fieldId prop is no longer mandatory and the for attribute is now derived from the id prop instead.

### Patch Changes

- aaef5c8: Layout property added to alert so you can showcase an alert as an full page alert

## 4.8.1

### Patch Changes

- 0157ba8: Text Area classes where not properly set in scss file

## 4.8.0

### Minor Changes

- d9727b9: Table columns now have a optional size field allowing for default set widths

### Patch Changes

- d9727b9: Added width 100% to layout types and update linked components using this class

## 4.7.3

### Patch Changes

- 8fcf59c: Added width 100% to layout types and update linked components using this class

## 4.7.2

### Patch Changes

- 22e4bed: Allign textarea remaining character to the right, instead of the left

## 4.7.1

### Patch Changes

- 20cbb12: fix menubar shifts and submenu placement when grid is turned off

## 4.7.0

### Minor Changes

- 4a66507: Nieuw component genaamd Skeleton loader

## 4.6.16

### Patch Changes

- 82d7db9: Added support to use img as a acceptable param for the hero image.

## 4.6.15

### Patch Changes

- 8ebb0f5: Hover on secondary menu items in footer resolved and remove grid display from secondary footer menu

## 4.6.14

### Patch Changes

- 061c377: Removed position relative from card with link indicator

## 4.6.13

### Patch Changes

- 72cde9a: Remove inline styling for table header

## 4.6.12

### Patch Changes

- 7a7e91a: Updated Footer component to display as a grid instead of flexbox. Added extra styling to make it usable on smaller screen devices

## 4.6.11

### Patch Changes

- 79d45ab: Unordered list icon has a min-width so it's always displayed over multiple lines

## 4.6.10

### Patch Changes

- 1b40bde: adjusted navigation and html structure

## 4.6.9

### Patch Changes

- c6acde0: Revert coding issue in checkbox

## 4.6.8

### Patch Changes

- 569401b: Checkbox checked cant be undefined

## 4.6.7

### Patch Changes

- 8b3276d: Removed value parameter from checkbox component

## 4.6.6

### Patch Changes

- 8ad586f: Fixed issue with full-card-link not applying proper styling

## 4.6.5

### Patch Changes

- 9585d9e: Removed value from checkbox interface to make the input field controlled

## 4.6.4

### Patch Changes

- d7b023d: Make Loader usuable

## 4.6.3

### Patch Changes

- f1acd87: changeset voor release van select

## 4.6.2

### Patch Changes

- 5b63cf3: changes background colour for submenu

## 4.6.1

### Patch Changes

- 950ab7e: update menubar and menubar mobile styling issues

## 4.6.0

### Minor Changes

- af62c22: Upgraded the Footer Component to support horizontal layout per column and the use of ReactNode as content

## 4.5.0

### Minor Changes

- 61b89bc: Updated MenuBar and MobileMenu to support SubMenus properly

## 4.4.10

### Patch Changes

- e64cd5a: Fixes for checkboxfilter and select

## 4.4.9

### Patch Changes

- 4411bea: Pass defaultValue parameter to select component

## 4.4.8

### Patch Changes

- 185af8a: Issues fixed with Checkbox Filter and Select field

## 4.4.7

### Patch Changes

- a0f95b0: Removed defaultValue from options and added value

## 4.4.6

### Patch Changes

- 2759ed6: Checkbox Group returns Id in currentSelection

## 4.4.5

### Patch Changes

- 0bc641f: Tag component now prioratizes the icon parameter instead of the type when displaying an icon

## 4.4.4

### Patch Changes

- 31d574f: Minor Issue with Checkbox Filter and correctly export it to react package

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

### Patch Changes

- 02380ff: Fixed issue with duplicate chevron and outbreaking inputfield

## 4.3.0

### Minor Changes

- 6284f7a: Create a new component called called Checkbox Filter. Updated icon to support logoblauw color and form-checkbox-group to have a onChange parameter.

## 4.2.1

### Patch Changes

- ba6a672: Fixed table header issues and design tokens updated

## 4.2.0

### Minor Changes

- 1dee453: Added a new componont to be used, the loader.

## 4.1.0

### Minor Changes

- 37945cc: Added new component: Counter Badge

## 4.0.1

### Patch Changes

- e0aff8b: All button types have a underscore added to the hover event

## 4.0.0

### Major Changes

- 6299e11: Added division property and --division variable to use instead of the layout prop

### Minor Changes

- 6299e11: Added option for 7-12 columns in Grid component

### Patch Changes

- 6299e11: Removed focus outline when selecting a Radio button
- 6299e11: Removed fixed height and added font size to FileInput component

## 3.0.0

### Major Changes

- a498e7d: Added division property and --division variable to use instead of the layout prop

### Minor Changes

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

## 1.7.0

### Minor Changes

- aa230ad: Added paragraph component

### Patch Changes

- 3962dc6: Added 3xs gap to LayoutFlow
- 3962dc6: Fixed gap property and added 3xs gap to Grid

## 1.6.0

### Minor Changes

- 8d5d1a4: Added --none modifier to margin and padding helpers, included helpers in ThemeProvider (React package) by default

## 1.5.0

### Minor Changes

- 9b0300b: Added scrollable content component

## 1.4.1

### Patch Changes

- 0a14f60: Added Hero content box as a separate div and class (not h1)

## 1.4.0

### Minor Changes

- fc69881: Added min-height to Header, renamed ButtonGroup to ActionGroup, renamed ExpandableText to ExpandableContent, add aria label to current page in Pagination

## 1.3.0

### Minor Changes

- c76d2fc: Split text/textarea input components into a separate text input component and textarea component

## 1.2.3

### Patch Changes

- 4d9854a: Changed classnames for padding/margin helpers (--sm suffix instead of -sm)

## 1.2.2

### Patch Changes

- 1b33d50: Added custom margin/padding helpers
- 1b33d50: Added helpers for padding and margin

## 1.2.1

### Patch Changes

- b1c08bf: 5f65632: Added container queries to Grid component
  5f65632: Add support for children in Card component
  5f65632: Add support for React JSX in Card title prop
  5f65632: Made Footer columns and items props optional
  5f65632: Extended Header type with div html attributes
  5f65632: Extended Heading type with HTML heading attributes
  5f65632: Added support for React nodes in Item List items
  5f65632: Added HTML div attributes to LayoutFlow type
  5f65632: Made items and useIcons props in MenuBar optional
  5f65632: Made props like items and size in mobile MenuBar optional

## 1.2.0

### Minor Changes

- c029d6a: Renamed url to link in BreadcrumbItem
- c029d6a: Renamed size prop to gap in LayoutFlow
- c029d6a: Added DataListItem component to include in DataList

### Patch Changes

- c029d6a: Fixed callback events (eg onChange, onFocus) for field components

## 1.1.0

### Minor Changes

- 747cf25: Added ThemeProvider, fixed integration of Utrecht based components

## 1.0.0

### Major Changes

- edb1cab: Initial release of React components
