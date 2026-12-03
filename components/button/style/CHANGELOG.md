# `@nl-rvo/css-button`

## 2.2.4

### Patch Changes

- 70e6648: Remove css imports from depedencies which are no longer used

## 2.2.3

### Patch Changes

- 8a4ae9a: fix(button, link): reduce icon-text gap from 12px to 8px

  The gap between icon and adjacent text in the button and link components has been reduced from `--rvo-space-sm` (12px) to `--rvo-space-xs` (8px). This applies to all button variants with icons and to link elements using `.rvo-link__text` or `.rvo-link--with-icon`.

## 2.2.2

### Patch Changes

- d0debaf: fix(button, link): replace focus ring with underline, align hover/focus styles

  All button variants now show a 4px underline on focus instead of the Utrecht focus ring. Solid variants (primary, secondary, quaternary, warning) use their existing text color for the underline. Subtle, tertiary, and warning-subtle keep their base colors (donkerblauw, hemelblauw, rood) on focus and when hovering a focused button. Hover also adds a 2px underline for all variants without changing background or text color.

  The link component now uses a text-underline-offset of 25% at all states (base, hover, active, focus). This ensures the underline remains visible even with descender-heavy text — without sufficient offset the line was hidden behind characters like g, j, and y.

## 2.2.1

### Patch Changes

- ef698d1: Update packages.json to have default exports
- Updated dependencies [ef698d1]
  - @nl-rvo/css-layout-flow@1.6.1

## 2.2.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-layout-flow@1.6.0

## 2.1.2

### Patch Changes

- 83a85f5: Implement the updated Icon component
- 084a230: Ensure package is published with provenance

## 2.1.1

### Patch Changes

- 2be8e44: Clean up button tokens and replace icon margin with gap token. Icon spacing is now handled by a single `gap` on the base element; duplicate `margin-inline-end`/`margin-inline-start` rules on icon-before/after variants have been removed.

## 2.1.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 2.0.2

### Patch Changes

- 8e4ad8b: Update Button component with type parameter

## 2.0.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 2.0.0

### Major Changes

- 5442d67: Removed third party Button Component to use own button setup and updated clasnames.
  Removed the following parameters which where used through Storybook or no longer required:

  - active
  - busy
  - focus
  - focusVisible
  - hover
  - alignToRightInGroup

  Using new classname for button: `rvo-button` instead of `utrecht-button`. All other class names using the previous classnames have also been updated with the classname prefix.
  Removed allButtons export from Component, as this is only used in Storybook Stories.

  Style Changes:
  No direct changes in the display of the Compnent, but the naming convension of the Component has been updated to use `.rvo-button` as prefix, instead of `.utrecht-button`.

### Minor Changes

- 3a6a613: Add correct icon before/after margins.

## 1.1.6

### Patch Changes

- 064091a: Fix some markdown error for alert and button component.
  Updated @whitespace/storybook-addon-html to the latest version to remove warning messages during the build process.
  Added remark-gfm dependency to enable rendering of tables inside Markdown.

## 1.1.5

### Patch Changes

- 23ea461: button css fixes

## 1.1.4

### Patch Changes

- f75e111: Added spacing between button icon and its content

## 1.1.3

### Patch Changes

- e0aff8b: Underline visible for all button types on hover

## 1.1.2

### Patch Changes

- 6451d00: Fixed quaternary color for button

## 1.1.1

### Patch Changes

- 19e94e5: Fix alignToRight className for Button component (when using it in a ActionGroup)

## 1.1.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.290_:
Added support for icon aria-label

_@nl-rvo/component-library-css@1.0.0-alpha.279_:
Simplified snippet by removing `.rvo-layout-row-inline`, `.rvo-layout-gap--xs`. `.rvo-layout-gap--sm` and `.rvo-layout-gap--md`

_@nl-rvo/component-library-css@1.0.0-alpha.2_:
Added component
