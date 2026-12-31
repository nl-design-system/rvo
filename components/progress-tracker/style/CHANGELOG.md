# `@nl-rvo/css-progress-tracker`

## 1.4.4

### Patch Changes

- 76b1e09: a11y(progress-tracker): render steps as a list and announce the status of each step

  The progress tracker now renders an `ol` with an `li` per step, so assistive technology announces the number of steps and the position in the list. Steps with a link get an `aria-label` that adds the status after the label, for example "Gebouwen, huidige stap", "Projectgegevens, afgerond" or "Documenten, nog open". The current step also gets `aria-current="step"`. Use the new optional `statusLabels` prop on the progress tracker to translate the status texts, for example to English, or `statusLabel` on a single step to override its text. The look of the tracker does not change.

- 6c75c43: fix(progress-tracker): run the line to the next step when a label wraps

  When the label of a step wrapped to more lines, the step got higher while the straight line kept its fixed height, so the line stopped before the bullet of the next step. Below the small bullet of the end step, the line also stuck out. The straight line now grows with the step and stops at the centre of the bullet of the next step.

## 1.4.3

### Patch Changes

- 1400da9: fix(progress-tracker): use the link component states for step links

  The step links of the progress tracker overrode the underline with a custom `text-decoration` rule, which reset the underline thickness on hover and focus. The step links now use the `noUnderline` option of the link component, so hover and focus look the same as the link component: an underline of 2px on hover and 4px on focus. The links still have no underline in the rest state.

## 1.4.2

### Patch Changes

- e52e9fd: fix(link): show link focus styles on :focus-visible only

  Link focus styles were applied on `:focus`, so they also appeared after a mouse click. They now follow `:focus-visible`, which keeps the clear focus indicator for keyboard users and drops it for pointer users. The hover exclusions in link, footer and alert and the focus underline in the progress tracker follow the same rule.

## 1.4.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.4.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.3.2

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.3.1

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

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

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.231_:
Added component
