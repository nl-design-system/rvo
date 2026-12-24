# @nl-rvo/react-table

## 1.0.3

### Patch Changes

- d9265aa: a11y(table): announce the sort state to screen readers

  Every column header always had `aria-sort="descending"` unless the column was sorted ascending, so screen readers such as VoiceOver announced a wrong state. Now only the sorted column has `aria-sort`, set to `ascending` or `descending`, and all other columns have none. Columns that are not sortable no longer render a button, and the sort icons are hidden from assistive technology.

- Updated dependencies [d9265aa]
  - @nl-rvo/css-table@1.10.2

## 1.0.2

### Patch Changes

- ef698d1: Update package.json to include default exports
- Updated dependencies [ef698d1]
  - @nl-rvo/css-table@1.10.1

## 1.0.1

### Patch Changes

- 6ba10cb: Update package.json with a public field

## 1.0.0

### Major Changes

- b1b55a0: First version of this React Component

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-table@1.10.0
