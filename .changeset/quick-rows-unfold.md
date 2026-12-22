---
"@nl-rvo/css-table": minor
"@nl-rvo/react-table": minor
"@nl-rvo/design-tokens": minor
---

feat(table): add expandable rows to the table

The experimental Expandable Table duplicated the table and hid its button without an accessible name. The Table now takes `rowDetails` with the details of each row, in the same order as `rows`. A row with details gets a button in a first column, with the same chevrons as the accordion, `aria-expanded` and `aria-controls`, and its details open in the next row across all columns. The details stay with their row when the table is sorted, and a table without `rowDetails` does not change.
