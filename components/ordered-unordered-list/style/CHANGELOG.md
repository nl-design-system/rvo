# `@nl-rvo/css-ordered-unordered-list`

## 1.5.2

### Patch Changes

- 8283147: fix(list): keep inline content in an icon list item together

  A list item of an unordered list with an icon (`rvo-ul--icon`) was a flex container, so text next to an inline element such as a link was split into separate columns. The list item is now a normal list item with the icon positioned in the padding, so mixed text and inline elements stay in one piece and long lines wrap under the text instead of under the icon. The icon looks the same as before.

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

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.3.2

### Patch Changes

- 3b31082: Updated all flex alignment and justify to prefix with flex-

## 1.3.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.3.0

### Minor Changes

- 1ad7499: Align list item markers (ul li) to the top when list content spans multiple lines.
- 1ad7499: Introduce new css variables to modify ul-icon image and before margin for more flexibility.

## 1.2.2

### Patch Changes

- e24ffcf: adjustmnent in ordered and unordered list component props

## 1.2.1

### Patch Changes

- 79d45ab: Unordered list icon has a min-width so it's always displayed over multiple lines

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.376_:
Added component
