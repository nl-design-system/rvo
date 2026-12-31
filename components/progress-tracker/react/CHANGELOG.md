# @nl-rvo/react-progress-tracker

## 1.0.6

### Patch Changes

- 76b1e09: a11y(progress-tracker): render steps as a list and announce the status of each step

  The progress tracker now renders an `ol` with an `li` per step, so assistive technology announces the number of steps and the position in the list. Steps with a link get an `aria-label` that adds the status after the label, for example "Gebouwen, huidige stap", "Projectgegevens, afgerond" or "Documenten, nog open". The current step also gets `aria-current="step"`. Use the new optional `statusLabels` prop on the progress tracker to translate the status texts, for example to English, or `statusLabel` on a single step to override its text. The look of the tracker does not change.

- Updated dependencies [76b1e09]
- Updated dependencies [6c75c43]
- Updated dependencies [49d8fe5]
  - @nl-rvo/css-progress-tracker@1.4.4
  - @nl-rvo/react-link@1.0.6

## 1.0.5

### Patch Changes

- @nl-rvo/react-link@1.0.5

## 1.0.4

### Patch Changes

- 1400da9: fix(progress-tracker): use the link component states for step links

  The step links of the progress tracker overrode the underline with a custom `text-decoration` rule, which reset the underline thickness on hover and focus. The step links now use the `noUnderline` option of the link component, so hover and focus look the same as the link component: an underline of 2px on hover and 4px on focus. The links still have no underline in the rest state.

- Updated dependencies [1400da9]
  - @nl-rvo/css-progress-tracker@1.4.3
  - @nl-rvo/react-link@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [1bbc261]
- Updated dependencies [e52e9fd]
  - @nl-rvo/react-link@1.0.3
  - @nl-rvo/css-progress-tracker@1.4.2

## 1.0.2

### Patch Changes

- ef698d1: Update package.json to include default exports
- Updated dependencies [ef698d1]
- Updated dependencies [ef698d1]
  - @nl-rvo/react-link@1.0.2
  - @nl-rvo/css-progress-tracker@1.4.1

## 1.0.1

### Patch Changes

- 6ba10cb: Update package.json with a public field
- Updated dependencies [6ba10cb]
  - @nl-rvo/react-link@1.0.1

## 1.0.0

### Major Changes

- b1b55a0: First version of this React Component

### Patch Changes

- Updated dependencies [b1b55a0]
- Updated dependencies [b1b55a0]
  - @nl-rvo/react-link@1.0.0
  - @nl-rvo/css-progress-tracker@1.4.0
