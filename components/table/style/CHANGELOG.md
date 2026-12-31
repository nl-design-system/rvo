# `@nl-rvo/css-table`

## 1.10.2

### Patch Changes

- d9265aa: a11y(table): announce the sort state to screen readers

  Every column header always had `aria-sort="descending"` unless the column was sorted ascending, so screen readers such as VoiceOver announced a wrong state. Now only the sorted column has `aria-sort`, set to `ascending` or `descending`, and all other columns have none. Columns that are not sortable no longer render a button, and the sort icons are hidden from assistive technology.

## 1.10.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.10.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.9.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.9.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 1.9.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.8.0

### Minor Changes

- 13f0d9c: Update scss and fix right font for wrapped button insde <th>.

## 1.7.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.7.0

### Minor Changes

- 09b1d14: Change vertical alignment to `baseline` for `.rvo-table-cell`.

## 1.6.0

### Minor Changes

- 8d7dddf: Table column headers are now buttons and be able to be read and interactived with through screenreaders

## 1.5.0

### Minor Changes

- 6e7620a: Add 'overflow-wrap: break-word' to table cells.

## 1.4.0

### Minor Changes

- d9727b9: Table columns now have a optional size field allowing for default set widths

## 1.3.2

### Patch Changes

- 72cde9a: Remove inline styling for table header

## 1.3.1

### Patch Changes

- ba6a672: Fixed table header issues and design tokens updated

## 1.3.0

### Minor Changes

- 6c75ec9: Improved Table styling

## 1.2.2

### Patch Changes

- 1c0c2da: Made table description optional

## 1.2.1

### Patch Changes

- 8e0a35f: Made table description optional

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.139_:
Added component
