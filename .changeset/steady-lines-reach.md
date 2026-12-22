---
"@nl-rvo/css-progress-tracker": patch
---

fix(progress-tracker): run the line to the next step when a label wraps

When the label of a step wrapped to more lines, the step got higher while the straight line kept its fixed height, so the line stopped before the bullet of the next step. Below the small bullet of the end step, the line also stuck out. The straight line now grows with the step and stops at the centre of the bullet of the next step.
