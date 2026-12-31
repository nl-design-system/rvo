# `@nl-rvo/css-tabs`

## 3.0.0

### Major Changes

- 2c2b504: feat(tabs)!: set the panel padding per side

  **What changed:** the `panelPadding` prop no longer accepts `true` or `false`. It now takes a size from the same scale as the Card padding: `'none'`, `'sm'`, `'md'`, `'lg'` or `'xl'`. The default is `'md'`, the same padding as before. The new `panelPaddingTop`, `panelPaddingRight`, `panelPaddingBottom` and `panelPaddingLeft` props take the same sizes and set one side; they take precedence over `panelPadding`. In HTML, use the `rvo-tabs__panel--padding-{top|right|bottom|left}-{size}` classes. The `rvo-tabs__panel--no-padding` class has been removed.

  **How to update:**

  - Replace `panelPadding={false}` with `panelPadding="none"`.
  - Remove `panelPadding={true}` (or `panelPadding`): the default padding applies without it.
  - In HTML, replace the `rvo-tabs__panel--no-padding` class with the four classes `rvo-tabs__panel--padding-top-none`, `rvo-tabs__panel--padding-right-none`, `rvo-tabs__panel--padding-bottom-none` and `rvo-tabs__panel--padding-left-none`.

## 2.1.2

### Patch Changes

- be7d61a: refactor(tabs): use component tokens for sizes and remove var fallbacks

  The tabs SCSS referenced common tokens directly for the sm, md and lg sizes and used invalid fallback values in `var()`. Added the component tokens `--rvo-tabs-sm-*`, `--rvo-tabs-md-*` and `--rvo-tabs-lg-*` for font size and gap, which reference the common tokens, and removed all fallbacks. Visual output is unchanged.

## 2.1.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 2.1.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 2.0.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 2.0.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 2.0.0

### Major Changes

- 914bb25: ### New

  - Refactored Tabs to an `items`-based API with explicit panel content.
  - Added full WAI-ARIA keyboard support (roving tabindex, Home/End, arrows, optional `activationMode="manual"`).
  - Added `before` / `after` slots for tab items (icons, badges, counters).
  - Added `size` variants (`sm`/`md`/`lg`) and token-friendly styling using CSS custom properties + logical properties.

  ### Deprecated / Breaking
  - Deprecated legacy `tabs` prop and `TabItem` composition API (fallback still supported temporarily).
  - Tabs should now be defined via `items`; panels are required per item.

## 1.3.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.2.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- 5a3bda4: Added tabs component

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.139_:
Added component
