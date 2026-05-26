---
name: story-point-estimator
description: >
  Estimate story points for engineering tasks using Mekari's Story Points Standardization Guideline.
  Takes any problem, feature request, bug report, or task description and breaks it down into
  estimable work items with story point values (0.5, 1, 2, 3, 5, 8 scale).
  Use when: (1) estimating story points for a task or set of tasks,
  (2) breaking down a large initiative into sprint-sized work items with SP estimates,
  (3) reviewing existing estimates for consistency,
  (4) preparing for sprint planning or grooming sessions.
  Triggers: "estimate", "story points", "SP estimate", "how many points", "break down this task",
  "size this work", "sprint planning", "grooming prep", "estimate effort".
---

# Story Point Estimator

Estimate story points for engineering tasks using Mekari's standardized guideline.
Read [sp-guideline.md](references/sp-guideline.md) before estimating.

## Scale

Only use: **0.5, 1, 2, 3, 5, 8**. No other values.

## Estimation Process

For each task or problem provided:

1. **Decompose** — Break the problem into discrete, implementable tasks. Each task should be a single deliverable unit of work (one ticket).

2. **Assess three dimensions per task** (from L2 mid-level engineer perspective):
   - **Complexity**: How many files/layers/services touched? How much new logic?
   - **Time**: Roughly how long for an L2 engineer?
   - **Risk/Uncertainty**: Known solution or requires investigation? External dependencies?

3. **Assign SP** — Match to the closest value on the scale using the complexity signals in the guideline.

4. **Flag 8SP+ tasks** — If any task feels like 8SP or more:
   - Mark it with a warning
   - Suggest how to split it into ≤5SP sub-tasks
   - Explain why it should be split (DORA LTFC target ≤3 days)

5. **Summarize** — Provide total SP and sprint feasibility context.

## Output Format

Adapt output to the user's request. Default to a markdown table:

```
| # | Task | SP | Complexity | Notes |
|---|------|----|------------|-------|
```

If 8SP+ tasks exist, add a "Suggested Breakdown" section after the table.

End with a summary: total SP, number of tasks, and any risks or assumptions.

When the user asks for CSV, Jira-compatible format, or other specific formats, comply.

## Rules

- All estimates assume **L2 mid-level engineer** perspective
- Round to the nearest valid SP value — never invent values like 4 or 6
- Prefer smaller tasks — a 5SP task split into 2+3 is better than a single 5
- Non-code work (meetings, investigations, documentation) can also be estimated — see common activities in the guideline
- If context is insufficient to estimate confidently, state assumptions explicitly and flag uncertainty
- When estimating a large initiative, group tasks by phase or epic for readability
