# @nl-rvo/react-menubar

## 1.1.1

### Patch Changes

- 49d8fe5: Update imports and removed unnecessary code
- Updated dependencies [49d8fe5]
  - @nl-rvo/react-icon@1.0.4
  - @nl-rvo/react-link@1.0.6
  - @nl-rvo/react-max-width-layout@1.0.4
  - @nl-rvo/react-button@1.0.6
  - @nl-rvo/react-dialog@1.0.6

## 1.1.0

### Minor Changes

- 55ed806: feat(menubar): bring back the active state of a menu item

  The menu item for the current page had no visible state since a fix in May 2025, so users could not see where they were. A menu item now accepts `active`. It gets an underline of 1px that becomes 2px on hover and focus, and the link gets `aria-current="page"` so screen readers announce it too. The hover and focus thickness now come from component tokens and the unused `topnav.item.active.font-weight` token is replaced by `topnav.item.active.text-decoration` and `topnav.item.active.text-decoration-thickness`.

### Patch Changes

- Updated dependencies [55ed806]
  - @nl-rvo/css-menubar@1.8.0
  - @nl-rvo/react-icon@1.0.3
  - @nl-rvo/react-button@1.0.5
  - @nl-rvo/react-link@1.0.5
  - @nl-rvo/react-dialog@1.0.5

## 1.0.4

### Patch Changes

- @nl-rvo/react-link@1.0.4
  - @nl-rvo/react-button@1.0.4
  - @nl-rvo/react-dialog@1.0.4

## 1.0.3

### Patch Changes

- 8af4738: Added the propeties LinkComponent and closeButtonText
- Updated dependencies [1bbc261]
- Updated dependencies [8af4738]
- Updated dependencies [8af4738]
  - @nl-rvo/react-link@1.0.3
  - @nl-rvo/react-max-width-layout@1.0.3
  - @nl-rvo/css-menubar@1.7.2
  - @nl-rvo/react-button@1.0.3
  - @nl-rvo/react-dialog@1.0.3

## 1.0.2

### Patch Changes

- ef698d1: Update package.json to include default exports
- Updated dependencies [ef698d1]
- Updated dependencies [ef698d1]
  - @nl-rvo/react-button@1.0.2
  - @nl-rvo/react-dialog@1.0.2
  - @nl-rvo/react-icon@1.0.2
  - @nl-rvo/react-link@1.0.2
  - @nl-rvo/react-max-width-layout@1.0.2
  - @nl-rvo/css-menubar@1.7.1

## 1.0.1

### Patch Changes

- 6ba10cb: Update package.json with a public field
- Updated dependencies [6ba10cb]
  - @nl-rvo/react-button@1.0.1
  - @nl-rvo/react-dialog@1.0.1
  - @nl-rvo/react-icon@1.0.1
  - @nl-rvo/react-link@1.0.1
  - @nl-rvo/react-max-width-layout@1.0.1

## 1.0.0

### Major Changes

- b1b55a0: First version of this React Component

### Patch Changes

- Updated dependencies [b1b55a0]
- Updated dependencies [b1b55a0]
  - @nl-rvo/react-button@1.0.0
  - @nl-rvo/react-dialog@1.0.0
  - @nl-rvo/react-icon@1.0.0
  - @nl-rvo/react-link@1.0.0
  - @nl-rvo/react-max-width-layout@1.0.0
  - @nl-rvo/css-menubar@1.7.0
