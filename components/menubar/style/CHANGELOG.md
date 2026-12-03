# `@nl-rvo/css-menubar`

## 1.8.0

### Minor Changes

- 55ed806: feat(menubar): bring back the active state of a menu item

  The menu item for the current page had no visible state since a fix in May 2025, so users could not see where they were. A menu item now accepts `active`. It gets an underline of 1px that becomes 2px on hover and focus, and the link gets `aria-current="page"` so screen readers announce it too. The hover and focus thickness now come from component tokens and the unused `topnav.item.active.font-weight` token is replaced by `topnav.item.active.text-decoration` and `topnav.item.active.text-decoration-thickness`.

## 1.7.2

### Patch Changes

- 8af4738: Change the value of the media query until the component displays the mobile version

## 1.7.1

### Patch Changes

- ef698d1: Update packages.json to have default exports
- Updated dependencies [ef698d1]
  - @nl-rvo/css-layout-flow@1.6.1

## 1.7.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-layout-flow@1.6.0

## 1.6.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.6.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 1.6.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.5.2

### Patch Changes

- cc69b9b: Menu items and submenu items now have similar padding sizes to one another.
- 3b31082: Updated all flex alignment and justify to prefix with flex-

## 1.5.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.5.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 1.4.0

### Minor Changes

- ad25307: Remove text-shadow on active menubar\_\_links.

## 1.3.7

### Patch Changes

- 73efb89: Removed zero padding for first and last child menu items.

## 1.3.6

### Patch Changes

- d9727b9: Added width 100% to layout types and update linked components using this class

## 1.3.5

### Patch Changes

- 8fcf59c: Added width 100% to layout types and update linked components using this class

## 1.3.4

### Patch Changes

- 20cbb12: fix menubar shifts and submenu placement when grid is turned off

## 1.3.3

### Patch Changes

- 1b40bde: adjusted navigation and html structure

## 1.3.2

### Patch Changes

- 5b63cf3: changes background colour for submenu

## 1.3.1

### Patch Changes

- 950ab7e: update menubar and menubar mobile styling issues

## 1.3.0

### Minor Changes

- 61b89bc: Updated MenuBar and MobileMenu to support SubMenus properly

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.1

### Patch Changes

- 5f65632: Made items and useIcons props in MenuBar optional

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.389_:
Add option to enable/disable background color design token (use `.rvo-topnav__background--color` to enable)

_@nl-rvo/component-library-css@1.0.0-alpha.365_:
Add option for menu item divider by using `rvo-topnav__item--with-divider` modifier

_@nl-rvo/component-library-css@1.0.0-alpha.282_:
Add option for vertical menu by adding `rvo-topnav__list--vertical` to `rvo-topnav__list`

_@nl-rvo/component-library-css@1.0.0-alpha.282_:
Simplified snippet by removing `rvo-layout-row` and `rvo-layout-gap--sm`

_@nl-rvo/component-library-css@1.0.0-alpha.5_:
Added component
