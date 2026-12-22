# `@nl-rvo/css-alert`

## 1.7.4

### Patch Changes

- 5eb29fd: style(button, alert): use lintblauw for the subtle button and show the word "Sluiten" on the alert close button

  The subtle button is now lintblauw instead of donkerblauw and no longer has a white background. The alert close button no longer overrides the icon colour and shows the text "Sluiten" next to the icon. Use the new optional `closeButtonLabel` prop to translate the text.

## 1.7.3

### Patch Changes

- 70e6648: Remove css imports from depedencies which are no longer used
- 0f6f4bb: style(alert): cap the content of an alert at 608px and centre it

  On a wide screen the lines of text in an alert became too long to read. The icon, text and close button are now centred as one group with a maximum width of 608px, from the new token `--rvo-alert-container-max-inline-size`. The background of the alert still spans the full width, and the `maxWidth` property of the component still sets a different width.

## 1.7.2

### Patch Changes

- e52e9fd: fix(link): show link focus styles on :focus-visible only

  Link focus styles were applied on `:focus`, so they also appeared after a mouse click. They now follow `:focus-visible`, which keeps the clear focus indicator for keyboard users and drops it for pointer users. The hover exclusions in link, footer and alert and the focus underline in the progress tracker follow the same rule.

## 1.7.1

### Patch Changes

- ef698d1: Update packages.json to have default exports

## 1.7.0

### Minor Changes

- b1b55a0: Updated package setup and how css is generated

## 1.6.3

### Patch Changes

- 084a230: Ensure package is published with provenance

## 1.6.2

### Patch Changes

- 93fdefc: Use CSS Logical properties, to support both `dir=ltr` and `dir=rtl`.

## 1.6.1

### Patch Changes

- 34bcb9f: Change the alert background color from rood-300 to rood-150

## 1.6.0

### Minor Changes

- fa36e07: Project structure updates

  - Moved all Storybook stories to the /stories directory.
  - Moved all documentation files to the /docs directory.
  - Removed React components from library-component-react and moved them into this package.
  - Update all .stories imports to the right react package "component-library-react"
  - Fix all Redundant / PascalCase lint warnings for .stories files.

## 1.5.1

### Patch Changes

- 11eb258: Update imports to support storybook v10

## 1.5.0

### Minor Changes

- 5442d67: Icon on Alert button updated with new parameters. CSS now targets .rvo-button instead of .utrecht-button

## 1.4.0

### Minor Changes

- dae7f09: design token and css name changes from logoblauw to lintblauw

## 1.3.3

### Patch Changes

- 064091a: Fix some markdown error for alert and button component.
  Updated @whitespace/storybook-addon-html to the latest version to remove warning messages during the build process.
  Added remark-gfm dependency to enable rendering of tables inside Markdown.

## 1.3.2

### Patch Changes

- 78a7fb2: add a bottom line when hovering on close button

## 1.3.1

### Patch Changes

- a6541cb: Renamed Layout parameter to maxWidth for Alert Component

## 1.3.0

### Minor Changes

- aaef5c8: Layout property added to alert so you can showcase an alert as an full page alert

## 1.2.0

### Minor Changes

- 0cdf4eb: Remove utrecht-components-css reference and include utrecht css per component when needed

## 1.0.0

### Major Changes

- daa0537: Create npm package for each component.

## Pre-releases

_@nl-rvo/component-library-css@1.0.0-alpha.362_:
Changed consended/wide to padding sizes (e.g. `rvo-alert-padding-md`)

_@nl-rvo/component-library-css@1.0.0-alpha.362_:
Added condensed/wide variant

_@nl-rvo/component-library-css@1.0.0-alpha.143_:
Added component
