---
"@nl-rvo/css-progress-tracker": minor
"@nl-rvo/react-progress-tracker": minor
"@nl-rvo/design-tokens": minor
---

feat(progress-tracker): make the progress tracker collapsible

A long progress tracker takes a lot of space, for example on a small screen. With `isCollapsible` the start step becomes the summary of a `details` element with a chevron, so users can collapse and expand the other steps. `isOpenByDefault` sets whether the progress tracker starts open or closed, and `openMediaQuery` opens it when the media query matches and closes it when it does not, for example `(min-width: 800px)`. The progress tracker only collapses when its first step is a start step, and without `isCollapsible` it does not change.
