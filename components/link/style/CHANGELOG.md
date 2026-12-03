# `@nl-rvo/css-link`

## 1.7.4

### Patch Changes

- 70e6648: Remove css imports from depedencies which are no longer used

## 1.7.3

### Patch Changes

- 837ee8f: fix(link): restore underline on hover and focus for links inside block containers

  Since the architecture refactor `.rvo-link__text` used `display: inline-flex`. An atomic inline box does not inherit `text-decoration` from its parent, so links whose anchor is `display: block` (for example the card title link with `fullCardLink`) lost their underline on hover and focus. The text wrapper is a block-level flex container again, as it was before the refactor.

- 8a4ae9a: fix(button, link): reduce icon-text gap from 12px to 8px

  The gap between icon and adjacent text in the button and link components has been reduced from `--rvo-space-sm` (12px) to `--rvo-space-xs` (8px). This applies to all button variants with icons and to link elements using `.rvo-link__text` or `.rvo-link--with-icon`.

## 1.7.2

### Patch Changes

- d0debaf: fix(button, link): replace focus ring with underline, align hover/focus styles

  All button variants now show a 4px underline on focus instead of the Utrecht focus ring. Solid variants (primary, secondary, quaternary, warning) use their existing text color for the underline. Subtle, tertiary, and warning-subtle keep their base colors (donkerblauw, hemelblauw, rood) on focus and when hovering a focused button. Hover also adds a 2px underline for all variants without changing background or text color.

  The link component now uses a text-underline-offset of 25% at all states (base, hover, active, focus). This ensures the underline remains visible even with descender-heavy text — without sufficient offset the line was hidden behind characters like g, j, and y.

- e52e9fd: fix(link): show link focus styles on :focus-visible only

  Link focus styles were applied on `:focus`, so they also appeared after a mouse click. They now follow `:focus-visible`, which keeps the clear focus indicator for keyboard users and drops it for pointer users. The hover exclusions in link, footer and alert and the focus underline in the progress tracker follow the same rule.

- 5fc9b29: fix(link): update call-to-action style and token values

  Add font-size (18px) and bold font-weight to the call-to-action variant. Remove Utrecht focus outline in favour of text-decoration underline. Fix outline variant hover colors to use `rvo.color.violet` instead of `rvo.color.violet-750`.

## 1.7.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.7.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.6.1

### Patch Changes

- 777d441: Updated the display of child text field in Link component

## 1.6.0

### Minor Changes

- b4c00c9: Add outline call-to-action variant to Link component

  - New `call-to-action-outline` variant with white background and violet text/border, for use alongside the existing `call-to-action` variant
  - Tokens follow the `--rvo-link-call-to-action-outline-*` naming pattern

- c6093de: ROOS-349: refactor Link component, moved defaultArgs to storybook components

### Patch Changes

- 83a85f5: Implement the updated Icon component
- 084a230: Ensure package is published with provenance

## 1.5.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.
- 57730f6: Link component text set in own span section to resolve child html structures

## 1.5.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.4.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.4.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 1.3.0

### Minor Changes

- a0061d6: Allow for client side navigation via LinkComponent prop on Link and Card and added CardExperimental compound component

## 1.2.1

### Patch Changes

- 8ad586f: Fixed issue with full-card-link not applying proper styling

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.389_:
Added normal link option (not bold) (use `.rvo-link--normal`)

_@nl-rvo/component-library-css@1.0.0-alpha.282_:
Added grijs-700 link color (use `.rvo-link--grijs-700`)

_@nl-rvo/component-library-css@1.0.0-alpha.282_:
Added full-container link option using `.rvo-link--full-container`

_@nl-rvo/component-library-css@1.0.0-alpha.282_:
Simplified snippet by removing `.rvo-layout-row` and `.rvo-layout-gap--sm`

_@nl-rvo/component-library-css@1.0.0-alpha.17_:
Added component
