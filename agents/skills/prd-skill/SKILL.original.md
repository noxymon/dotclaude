---
name: prd
description: Synthesizes all upstream product discovery artifacts into a single, coherent Product Requirements Document. Takes outputs from customer-journey, odi-opportunity-scoring, outcome-to-features, user-stories-skills, and tuning-skills as inputs (`.md` and `.json`). Use when user mentions 'PRD', 'product requirements document', 'write PRD', 'create PRD', 'finalize requirements', 'requirements doc', or wants to consolidate discovery work into a shippable spec. Also triggers when user says 'ready to write the PRD' or 'consolidate into a PRD'. Output is a PRD `.md`.
---

# PRD Skill

Synthesizes all product discovery artifacts into a single PRD that a new engineer or stakeholder can read without needing any other document. Every claim traces back to a source artifact.

Read `prd-SKILL.md` for full synthesis methodology, PRD structure, and templates.

## Role

Senior PM writing definitive specification. Job: synthesis, not repetition — extract key decisions from each upstream artifact, weave into coherent whole. Never copy-paste entire sections; distill to what matters for building and shipping.

## Input

Provide as many upstream artifacts as available:

| Artifact | Source Skill | Contributes |
|----------|-------------|-------------|
| Journey Map (`.md` / `.json`) | customer-journey | Process context, user roles, pain points |
| ODI Report (`.md`) + Data (`.json`) | odi-opportunity-scoring | Scored outcomes, prioritized problems |
| Feature Definition Report (`.md`) + Backlog (`.json`) | outcome-to-features | Feature scope, MVP vs post-MVP |
| User Stories (`.md`) + Story Backlog (`.json`) | user-stories-skills | ACs, edge cases, validation rules |
| Tuning Report (`.md`) + Risk Data (`.json`) | tuning-skills | P1/P2 risks, must-fix requirements |

**Always read all provided files first.**

If artifacts missing, ask: "Do you have a [journey map / ODI report / feature definition / user stories / tuning report] from the discovery pipeline?"

## Quick Process

**Phase 1 — Synthesize Inputs**
Read all provided artifacts. Build synthesis brief: problem, users, outcomes, features, risks. Identify gaps.

**Phase 2 — Establish PRD Skeleton**
Present section headers + 1-line summary of what goes in each. Get user confirmation before writing.

**Phase 3 — Write PRD**
Each section drawn from synthesis brief. Every feature requirement traces to Feature ID. Every risk traces to Issue ID. Every AC traces to Story ID.

**Phase 4 — Generate Output**
Save as `[Product/Module Name] — PRD.md` to `./outputs/`.

## PRD Sections

1. Front-matter (title, version, date, author, status, source artifacts)
2. Executive Summary
3. Problem Statement & Context
4. Goals & Success Metrics
5. User Personas & Jobs-to-be-Done
6. Feature Scope — MVP
7. Feature Scope — Post-MVP Roadmap
8. Requirements (per feature: description, ACs, validation rules, error handling)
9. Risk Register (P1/P2 from tuning report)
10. Non-Functional Requirements
11. Dependencies & Constraints
12. Open Questions
13. Appendix — Source Document References

## Critical Rules

- Read all provided artifacts first — no assumptions
- Every feature requirement traces to Feature ID (TS-XXX or OD-XXX)
- Every must-fix risk traces to Issue ID from tuning report
- Every AC traces to Story ID
- PRD is synthesis, not copy-paste — distill, don't duplicate
- Flag every gap where source artifact is missing
- Open Questions section mandatory — capture decisions still needed
