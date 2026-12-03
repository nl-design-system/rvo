# `@nl-rvo/css-form-feedback`

## 1.5.2

### Patch Changes

- d98d6a8: fix(form-feedback): keep the icon at the top of a multi-line message

  When a message in a form field ran over multiple lines, the icon was centred vertically next to the text. The icon now stays at the top, with a margin of 4px from the new token `--rvo-form-feedback-icon-margin-block-start`.

## 1.5.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.5.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.4.1

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.4.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.3.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.3.0

### Minor Changes

- 5442d67: Removed third party component imports and updated CSS to be inline with the original designs

## 1.2.1

### Patch Changes

- fec3bba: Updated Feedback components design tokens and CSS

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.280_:
Simplified snippet by removing `rvo-layout` and `rvo-layout-gap--sm`

_@nl-rvo/component-library-css@1.0.0-alpha.73_:
Added component
