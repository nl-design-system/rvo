# `@nl-rvo/css-form-radio-button`

## 1.5.3

### Patch Changes

- 70e6648: Change @import to @use for styling from dependencies

## 1.5.2

### Patch Changes

- fc941a9: fix(form-field, radio-button, checkbox): make labels fully clickable and show pointer cursor

  The form-field label had `id={id}` instead of `htmlFor={id}`, which meant clicking
  the label did not activate the associated form control (e.g. checkbox, text input).
  Also fixes a mismatch where `aria-labelledby` referenced `${id}-label` but the
  label's id was `${id}`. Radio button and checkbox labels now show a pointer cursor
  on hover (via `--utrecht-action-activate-cursor`) and a not-allowed cursor when disabled.

## 1.5.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.5.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.4.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.4.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 1.4.0

### Minor Changes

- 8c0a7f8: Update related utrecht css packages.

## 1.3.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.2.3

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.2.2

### Patch Changes

- 6299e11: Removed focus outline when selecting a Radio button

## 1.2.1

### Patch Changes

- a498e7d: Removed focus outline when selecting a Radio button

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.1

### Patch Changes

- c029d6a: Fixed callback events (eg onChange, onFocus) for field components

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.281_:
Simplified snippet by replacing `rvo-layout-column`, `rvo-layout-gap--md` and `rvo-layout--wrap` with `rvo-radio-button`

_@nl-rvo/component-library-css@1.0.0-alpha.24_:
Added component
