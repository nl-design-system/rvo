---
"@nl-rvo/css-tabs": major
"@nl-rvo/react-tabs": major
---

feat(tabs)!: set the panel padding per side

**What changed:** the `panelPadding` prop no longer accepts `true` or `false`. It now takes a size from the same scale as the Card padding: `'none'`, `'sm'`, `'md'`, `'lg'` or `'xl'`. The default is `'md'`, the same padding as before. The new `panelPaddingTop`, `panelPaddingRight`, `panelPaddingBottom` and `panelPaddingLeft` props take the same sizes and set one side; they take precedence over `panelPadding`. In HTML, use the `rvo-tabs__panel--padding-{top|right|bottom|left}-{size}` classes. The `rvo-tabs__panel--no-padding` class has been removed.

**How to update:**

- Replace `panelPadding={false}` with `panelPadding="none"`.
- Remove `panelPadding={true}` (or `panelPadding`): the default padding applies without it.
- In HTML, replace the `rvo-tabs__panel--no-padding` class with the four classes `rvo-tabs__panel--padding-top-none`, `rvo-tabs__panel--padding-right-none`, `rvo-tabs__panel--padding-bottom-none` and `rvo-tabs__panel--padding-left-none`.
