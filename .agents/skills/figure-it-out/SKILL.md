---
name: figure-it-out
description: "Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor to the task, runs a hypothesis loop, and logs decisions. Use for /figure-it-out or 'figure it out'."
---

# Figure it out

When the task matches no narrower playbook, design one. The deliverable before execution is the workflow itself: a sequence of phases that scales rigor to the task, runs checks iteratively, and leaves a decision trail a human can audit after stepping away.

## Start

Open a checklist whose first item is to list the installed principle skills that apply (such as `principle-sequence-verifiable-units`, `principle-prove-it-works`, `principle-build-the-lever`, `principle-never-block-on-the-human`, and `principle-outcome-oriented-execution`). Then add the phases below as items.

## Phase A: Frame

Ground first, then commit. Don't start the run until you can state:

- The definition of done as a falsifiable check (apply `principle-prove-it-works`).
- Scope, quantified: rough units and effort, plus the blockers grounding surfaced.
- The rigor level, biased high. One-way doors and high blast radius get more. Reversible low-stakes steps get less. Rigor is gates and artifacts, not "try harder".

Present the framing and tradeoffs before committing to a long run. Reversible work proceeds (apply `principle-never-block-on-the-human`), while long or irreversible runs earn an upfront checkpoint.

## Phase B: Design the workflow

Decompose into atomic, independently-checkable units. Sequence riskiest-unknown-first. Build scaffolding and verification before executing bulk steps.

- Capture the baseline from the pre-change state so the check reads as "old value vs new value".
- For one-way-door design decisions, apply `architect`. Skip it for mechanical work whose shape is already concrete, and prefer the simplest solution that works.
- Decide what fans out. Parallelize only across independent seams with isolated state, and don't over-fan.
- Write the designed phase list down so the human can review it.

Then execute the design. Add its steps to the checklist between Phase C and Phase D. Run each under Phase C loop discipline, updating the Phase D log as each step lands rather than saving the whole trail for the end.

## Phase C: Run the loop

Each unit is an experiment. State the hypothesis, make the smallest change, measure against the predicate on the real artifact, keep it if it advanced, revert it if it didn't. Apply `principle-sequence-verifiable-units`, verifying each unit before starting the next instead of batching checks at the end.

- Verify by inspecting the real artifact or live state, never a self-report. When something passes too easily, suspect the observation method before the system.
- Pair delegated work with an independent check. If the check itself is wrong, fix the check rather than routing around it.
- A verdict is `VERIFIED`, `NOT VERIFIED`, or `INCONCLUSIVE`. Inconclusive is not a pass. Don't hide a negative.

## Phase D: Keep the audit trail

Keep a concise decision-and-result log (step, action, evidence, verdict, and any open items for follow-up). Commit or save it where the human can read it after stepping away.

## Phase E: Verify and hand back

Check the whole against the Phase A predicate on the real product or target state, not just intermediate checks. Encode any recurring correction as a reusable gate, script, or checklist.

**Reply:** the playbook you designed, the rigor level and why, the decision-trail path, what's verified against the predicate, and what's still open.
