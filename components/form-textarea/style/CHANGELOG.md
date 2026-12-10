# `@nl-rvo/css-form-textarea`

## 1.6.3

### Patch Changes

- 70e6648: Change @import to @use for styling from dependencies

## 1.6.2

### Patch Changes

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

## 1.6.1

### Patch Changes

- ef698d1: Update packages.json to have default exports
- Updated dependencies [ef698d1]
  - @nl-rvo/css-layout-flow@1.6.1

## 1.6.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-layout-flow@1.6.0

## 1.5.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.5.1

### Patch Changes

- b3806fb: Repair the focus event on this component
- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 1.5.0

### Minor Changes

- 8c0a7f8: Update related utrecht css packages.

## 1.4.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.3.2

### Patch Changes

- c780f1e: Aligned TextArea character counter to the left

## 1.3.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.3.0

### Minor Changes

- 5442d67: Removed third party component imports and updated CSS to be inline with the original designs

## 1.2.4

### Patch Changes

- 0157ba8: Text Area classes where not properly set in scss file

## 1.2.3

### Patch Changes

- 22e4bed: Allign textarea remaining character to the right, instead of the left

## 1.2.2

### Patch Changes

- 4bcd28e: Change height of input and select fields from 45px to 48px

## 1.2.1

### Patch Changes

- de80995: Moved remaining characters indicator in TextArea to the left

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.1.0

### Minor Changes

- c76d2fc: Split text/textarea input components into a separate text input component and textarea component

## 1.0.1

### Patch Changes

- c029d6a: Fixed callback events (eg onChange, onFocus) for field components

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.288_:
Added xs size option (`utrecht-textbox--xs`)

_@nl-rvo/component-library-css@1.0.0-alpha.238_:
Added max length + remaining characters indicator

_@nl-rvo/component-library-css@1.0.0-alpha.17_:
Added component
