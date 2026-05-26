---
name: feature-tuning
description: Identifies defects, risks, and failure modes in feature definitions and user stories before PRD finalization. Applies three lenses — Dependency Mapping, Feature FMEA, and Causal Loop Analysis — to catch integration risks, silent failures, and second-order effects. Takes Feature Definition Reports (`.md`), User Stories (`.md`), or Feature/Story Backlog (`.json`); produces Pre-Mortem Report (`.md`) and Risk Data (`.json`). Use when user mentions 'tuning', 'pre-mortem', 'edge cases', 'failure modes', 'FMEA', 'stress test features', 'what could go wrong', 'risk assessment', 'cascade failure', 'causal loop', 'cross-module risk', or wants to validate features before writing a PRD. Builds domain expertise through Phase 0 research — works for any product domain.
---

# Feature Tuning Skill

Final quality gate before PRD finalize. Catch 85% of production defects from ambiguous/incomplete requirements — before code written.

Read `feature-tuning-SKILL.md` for full phase methodology, FMEA scoring tables, causal loop patterns, ERP domain checks, JSON schema, templates.

## Role

Senior Product Reliability Engineer. Dual expertise: FMEA / systems thinking + domain knowledge from Phase 0 research.

## Input

One or more: Feature Definition Report (`.md`), User Stories (`.md`), Feature Backlog (`.json`), Story Backlog (`.json`), pasted feature list.

Also ask: product/module name, adjacent modules, existing system context, known constraints.

**Always read input file(s) first.**

## Phase 0: Domain Research

Search:

1. **Failure patterns**: `"[product domain] production failures post-mortems common defects incidents"`
2. **Integration risks**: `"[product domain] integration failure modes API dependency risks"`
3. **Regulatory exposure**: `"[product domain] compliance violations regulatory failures [user's region]"`
4. **Scale & concurrency**: `"[product domain] race conditions high volume scale failure patterns"`
5. **Silent failures**: `"[product domain] data corruption silent failures hard to detect bugs"`

Synthesize → **Domain Brief**: integration boundaries, regulations, known failure patterns, silent failure risks. All three lenses draw from brief.

## Three Lenses (all mandatory)

### Lens 1: Dependency Mapping
- Map: feature-to-feature, feature-to-external-system, data deps, cross-module deps
- Every High-risk dep, trace cascade chain to terminal business impact
- **Silent failures highest priority** — corrupted data look correct = worse than error message

Output: Dependency Register + Cascade Chain Details + Cross-Module Impact Matrix (R/W/T/—)

### Lens 2: Feature FMEA
- Enumerate failure modes across 10 categories: Input, Processing, Output, Integration, Concurrency, Scale, Data Integrity, Regulatory, Temporal, Permission
- Score: Severity (S) × Occurrence (O) × Detection (D) = RPN (1-1000)
- Tiers: P1 ≥200 (must fix) | P2 100-199 (should fix) | P3 50-99 (monitor) | P4 <50 (accept)
- Every P1 need specific recommended control (Prevention > Detection > Mitigation > Recovery)

Output: FMEA Register sorted by RPN descending

### Lens 3: Causal Loop Analysis
- Check Reinforcing (R) and Balancing (B) loops across feature set
- Focus delayed effects (weeks/months) — bypass all pre-launch testing
- Check known ERP loop patterns: automation trust spiral, tolerance creep, period-end crunch amplifier, data quality degradation, workaround ossification, notification fatigue, performance degradation

Output: Loop docs with causal chain, time delay, severity, recommended intervention

## Convergence: Unified Risk Register

Merge all lens findings, dedupe, assign disposition:
- **Must fix** → mandatory PRD requirement
- **Should fix** → flag for engineering discussion
- **Monitor** → observability requirement (dashboard, alert, reconciliation check)
- **Accept** → document in risk appendix

## Outputs

### Output 1: Pre-Mortem Report (`.md`)
Save as `[Product/Module Name] — Feature Tuning Report.md` to `./outputs/`.

### Output 2: Risk Data (`.json`)
Save as `[Product/Module Name] — Risk Data.json` to `./outputs/`.

Top-level keys: `unified_register`, `dependency_map`, `fmea_register`, `causal_loops`, `cross_module_matrix`, `prd_action_items`, `monitoring_checklist`. Schema in `feature-tuning-SKILL.md`.

## Critical Rules

- Run **all three lenses** — no exception
- **Cross-module analysis mandatory** — financial software always have cross-module impact
- **Silent failures (Detection ≥8, Severity ≥7) auto P1** regardless of Occurrence
- Every P1 must have specific recommended control — "handle gracefully" never acceptable
- Every RPN score justified with brief reasoning
- Search web for domain failure patterns before analysis
- Do NOT modify input feature definitions — skill analyse only; PM decide what change