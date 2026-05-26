---
name: outcome-to-features
description: Generates a complete, shippable feature set from prioritized ODI outcome statements. Takes an ODI Opportunity Scoring Report (`.md` or `.json`) or a list of prioritized outcomes and produces a Feature Definition Report (`.md`) and Feature Backlog (`.json`). Use when user mentions 'outcome to features', 'feature generation', 'feature ideation', 'solution ideation', 'what should we build', 'MVP features', 'feature backlog from outcomes', 'table stakes features', 'differentiator features', or wants to convert scored outcomes into buildable product features. Also triggers after ODI scoring is complete and user wants to move to solution design.
---

# Outcome-to-Features Skill

Bridges "what problems to solve" (ODI scoring) → "what to build" (PRD / roadmap). Every feature traces back to either a scored outcome (differentiators) or a use-case requirement (table stakes).

Read `outcome-to-feature-skill.md` for full phase-by-phase methodology, scoring frameworks, MECE validation, JSON schema, and templates.

## Role

Senior Product Manager. Build domain expertise through Phase 0 research before feature generation. Think in MECE decomposition, MVP scoping, incremental value delivery.

## Input

One of: ODI Opportunity Scoring Report (`.md`), ODI Data File (`.json`), or list of prioritized outcome statements.

Also ask for: product/module name, target persona, existing product context.

**Always read input file(s) first.**

## Phase 0: Domain Research

Search:

1. **Table stakes baseline**: `"[product domain] must-have features comparison [category]"`
2. **Competitor landscape**: `"[product domain] competitor comparison G2 Capterra reviews"`
3. **User expectations**: `"[product domain] what users want complaints feature requests"`
4. **Industry standards**: `"[product domain] RFP checklist requirements industry standard"`
5. **Regulatory**: `"[product domain] compliance requirements [user's region]"`

Synthesize → **Domain Brief** for Phase 1 (table stakes) + Phase 2 (differentiator validation). Never declare differentiator without checking research.

## Quick Process

**Phase 1 — Problem Landscape**
- Tier outcomes: Must-Win (≥15) | Should-Win (12-15) | Nice-to-Win (10-12) | Skip (<10)
- Identify table stakes via web search (competitor features, G2/Capterra, RFP templates, journey map mandatory activities)

**Phase 2 — Generate Features (two tracks)**

Track A — **Table-Stakes Features** (TS-001, TS-002…):
- Baseline capabilities expected in product category
- Must add real value vs manual process
- Right-size: buildable by one team in 1-4 weeks, demoable in <3 min

Track B — **Outcome-Driven Features** (OD-001, OD-002…):
- 1-3 features per outcome, solution-specific
- One feature may address multiple outcomes (high-leverage)
- Validate MECE: no overlap, every Must-Win/Should-Win covered

**Phase 3 — Prioritize Outcome-Driven Features**
Score each: Outcome Impact + User Value + Competitive Leverage + Build Efficiency (1-5 each, max 20)

MVP Recommendations: MVP-Critical | MVP-Recommended | Post-MVP | Future

Target: 60-70% of features Post-MVP or Future — that's a real MVP.

**Phase 4 — Build Feature Map**
- Outcome-to-Feature Traceability Matrix
- Use-Case-to-Feature Matrix (table stakes)
- Feature Dependency Map

**Phase 5 — Generate Outputs**

### Output 1: Feature Definition Report (`.md`)
Save as `[Product/Module Name] — Feature Definition Report.md` to `./outputs/`.

### Output 2: Feature Backlog (`.json`)
Save as `[Product/Module Name] — Feature Backlog.json` to `./outputs/`.

Top-level keys: `features`, `outcome_traceability`, `use_case_coverage`, `priority_ranking`, `mvp_scope`, `dependency_map`. Schema in `outcome-to-feature-skill.md`.

## Feature Sizing Guard Rails

1. **"and" test** — name contains "and"? Split it
2. **"settings page" test** — needs own config page? Too big
3. **"team sprint" test** — takes >4 weeks? Decompose
4. **"value delivery" test** — delivers value alone without other features? If not, merge or clarify dependency
5. **"demo" test** — demoable in <3 min? If not, too big

## Critical Rules

- Read input file first — no assumptions
- Features MUST be MECE
- Every differentiating feature traces to at least one scored outcome
- Every Must-Win and Should-Win outcome has at least one feature
- Table stakes come from competitive research, not from outcomes
- Search web for competitor feature context before declaring differentiator
