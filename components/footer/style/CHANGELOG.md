# `@nl-rvo/css-footer`

## 1.11.3

### Patch Changes

- 42072e1: style(footer): use a thicker underline on focused links

  Focused footer links no longer get a background color. They get a thicker underline instead, the same as focused links and menu items, and the text stays white. The hover underline of footer links is as thick as the hover underline of regular links. Links with only an icon get an underline below the icon on hover and on focus.

## 1.11.2

### Patch Changes

- e52e9fd: fix(link): show link focus styles on :focus-visible only

  Link focus styles were applied on `:focus`, so they also appeared after a mouse click. They now follow `:focus-visible`, which keeps the clear focus indicator for keyboard users and drops it for pointer users. The hover exclusions in link, footer and alert and the focus underline in the progress tracker follow the same rule.

## 1.11.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.11.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-max-width-layout@1.4.0

## 1.10.1

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.10.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.9.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.9.0

### Minor Changes

- 5442d67: Removed third party Footer Component to use default footer html tag. Added correct color to `.rvo-footer__payoff` in CSS.

## 1.8.0

### Minor Changes

- 99b3741: Replaced the Heading elements in the Footer with span elements and updated rvo_footer\_\_column-title styling

## 1.7.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 1.6.0

### Minor Changes

- 6342755: Updated the Heading component inside these components

## 1.5.3

### Patch Changes

- d9727b9: Added width 100% to layout types and update linked components using this class

## 1.5.2

### Patch Changes

- 8fcf59c: Added width 100% to layout types and update linked components using this class

## 1.5.1

### Patch Changes

- 8ebb0f5: Hover on secondary menu items in footer resolved and remove grid display from secondary footer menu

## 1.5.0

### Minor Changes

- 7a7e91a: Updated Footer component to display as a grid instead of flexbox. Added extra styling to make it usable on smaller screen devices

## 1.4.0

### Minor Changes

- af62c22: Upgraded the Footer Component to support horizontal layout per column and the use of ReactNode as content

## 1.3.1

### Patch Changes

- 7c8114c: Allow for empty pay-off in Footer component

## 1.3.0

### Minor Changes

- 8dd0fe7: Added optional pay-off and secondary menu (first menu columns are now called primary-menu)

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## 1.0.1

### Patch Changes

- 5f65632: Made Footer columns and items props optional

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.290_:
Updated snippet to put column labels outside of menu item list

_@nl-rvo/component-library-css@1.0.0-alpha.284_:
Added option for MaxWidthLayout (add `rvo-footer--sm`, `rvo-footer--md` or `rvo-footer--lg` to the footer) and full-width background (add a div with `.rvo-footer-bg` around the footer)

_@nl-rvo/component-library-css@1.0.0-alpha.279_:
Removed MaxWidthLayout element

_@nl-rvo/component-library-css@1.0.0-alpha.179_:
Added component
