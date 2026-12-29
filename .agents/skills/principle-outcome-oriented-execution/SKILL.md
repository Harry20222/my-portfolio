---
name: principle-outcome-oriented-execution
description: "Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target state; don't preserve smooth intermediate states with throwaway compatibility work."
---

# Outcome-Oriented Execution

Optimize for the intended, verifiable end state rather than preserving smooth intermediate states.

**Why:** Keeping every intermediate step fully stable often creates temporary compatibility work that becomes long-lived debt. Converge on the target state and prove correctness at explicit verification boundaries.

**Core rule:**
- Prioritize end-state integrity over transitional stability.
- Intermediate breakage or temporary state changes are acceptable when planned, scoped, and reversible.

**Guardrails:**
- Use this for planned rewrites and migrations with explicit phase boundaries.
- Declare where temporary state changes are acceptable.
- Keep high-signal checks for actively touched areas while migrating.
- Require full verification at plan completion.
