# @nl-rvo/react-tabs

## 2.0.0

### Major Changes

- 2c2b504: feat(tabs)!: set the panel padding per side

  **What changed:** the `panelPadding` prop no longer accepts `true` or `false`. It now takes a size from the same scale as the Card padding: `'none'`, `'sm'`, `'md'`, `'lg'` or `'xl'`. The default is `'md'`, the same padding as before. The new `panelPaddingTop`, `panelPaddingRight`, `panelPaddingBottom` and `panelPaddingLeft` props take the same sizes and set one side; they take precedence over `panelPadding`. In HTML, use the `rvo-tabs__panel--padding-{top|right|bottom|left}-{size}` classes. The `rvo-tabs__panel--no-padding` class has been removed.

  **How to update:**

  - Replace `panelPadding={false}` with `panelPadding="none"`.
  - Remove `panelPadding={true}` (or `panelPadding`): the default padding applies without it.
  - In HTML, replace the `rvo-tabs__panel--no-padding` class with the four classes `rvo-tabs__panel--padding-top-none`, `rvo-tabs__panel--padding-right-none`, `rvo-tabs__panel--padding-bottom-none` and `rvo-tabs__panel--padding-left-none`.

### Patch Changes

- Updated dependencies [2c2b504]
  - @nl-rvo/css-tabs@3.0.0

## 1.0.3

### Patch Changes

- Updated dependencies [be7d61a]
  - @nl-rvo/css-tabs@2.1.2

## 1.0.2

### Patch Changes

- ef698d1: Update package.json to include default exports
- Updated dependencies [ef698d1]
  - @nl-rvo/css-tabs@2.1.1

## 1.0.1

### Patch Changes

- 6ba10cb: Update package.json with a public field

## 1.0.0

### Major Changes

- b1b55a0: First version of this React Component

### Patch Changes

- Updated dependencies [b1b55a0]
  - @nl-rvo/css-tabs@2.1.0
