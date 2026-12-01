---
"@nl-rvo/assets": patch
---

fix(deps): update dev dependencies to resolve critical cross-spawn vulnerability

Update the sass dev dependency and the lockfile so that `pnpm audit` no longer reports the critical cross-spawn command injection issue.
