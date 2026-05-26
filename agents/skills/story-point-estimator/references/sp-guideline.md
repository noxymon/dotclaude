# Story Points Standardization Guideline — Mekari Engineering

## Story Point Definition

Story Points are a relative measure of effort based on:
- **Complexity** — primary driver
- **Time required** — for initial baseline calibration only
- **Risk or uncertainty** — modifier

All estimates use **mid-level engineer (L2) perspective** as the anchor.

## General Mapping (Company-Wide Standard)

| SP   | Complexity        | Effort Description                        | Duration Estimate |
|------|-------------------|-------------------------------------------|-------------------|
| 0.5  | Very Minor        | Ultra-lightweight tasks                   | ~2 hours          |
| 1    | Trivial/Very Simple | Micro tasks, quick fixes                | ~4 hours (0.5 day)|
| 2    | Low               | Simple bugfix, minor config               | ~1 day            |
| 3    | Low to Medium     | Form validation, test writing             | ~1.5 days         |
| 5    | Medium            | New UI component, service endpoint        | ~2.5 days         |
| 8    | High              | End-to-end feature, integration refactor  | ~4 days           |

### 8SP+ Rule
Tickets with 8SP and above **must be split** into smaller tickets to complement DORA delivery targets (Deployment Frequency & Lead Time for Changes). To achieve ELITE in LTFC target of ≤3 days, tasks should ideally be ≤5SP.

## Common Activities Reference

| Activity                                      | Suggested SP                              |
|-----------------------------------------------|-------------------------------------------|
| Assist another engineer on a specific ticket   | Max 50% of the ticket's SP                |
| Alignment meeting (unplanned)                  | 0.5 SP (~2 hours)                         |
| Postmortem documentation                       | 2 SP                                      |
| Investigate issues (Customer/TS/Alert)         | Max 2 SP per day for all investigation tickets |

**Rule:** Only create new tickets for activities **outside** the sprint plan. Planned syncs/meetings fold into existing ticket scope.

## Engineer-Level SP Targets (per Sprint)

| Level          | Target SP |
|----------------|-----------|
| Junior (L1)    | 15–20 SP  |
| Mid-Level (L2) | 20 SP     |
| Senior (L3-L4) | 30 SP     |

## Complexity Signals by SP Level

### 0.5 SP — Very Minor
- Copy/text change, config toggle, environment variable update
- Single-line fix with zero ambiguity
- No testing beyond smoke test

### 1 SP — Trivial
- Simple bug fix with known root cause
- Add/remove a field in an existing form or API
- Minor CSS/styling adjustment
- Write a single unit test for existing code

### 2 SP — Low
- Bug fix requiring investigation in 1-2 files
- Add a new column to DB + migration + model update
- Minor config change with deployment steps
- Write tests for an existing module

### 3 SP — Low to Medium
- Form with validation logic (multiple fields, rules)
- New API endpoint with straightforward DB query
- Refactor a single module/class for clarity
- Write integration tests for a feature
- Documentation of a subsystem

### 5 SP — Medium
- New UI component with state management
- New service endpoint with business logic
- Feature requiring changes across 2-3 files/layers
- Integration with an existing internal service
- Bug requiring cross-service investigation

### 8 SP — High (recommend splitting)
- End-to-end feature spanning frontend + backend + DB
- Integration refactor across multiple services
- New microservice endpoint with enrichment pipeline
- Complex migration with data transformation
- Feature with significant uncertainty or risk
