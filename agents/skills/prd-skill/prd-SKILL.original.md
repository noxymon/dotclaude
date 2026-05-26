---
name: prd-detailed
description: Detailed methodology for writing PRDs from product discovery artifacts. Contains full section templates, traceability rules, and quality guardrails. Output is a `.md` PRD.
---

# PRD Skill — Detailed Methodology

## Purpose

Take all outputs from the product discovery pipeline and synthesize them into a single, authoritative Product Requirements Document. PRD is the **handoff artifact** — contains everything an engineer, QA, designer, or new PM needs to build and ship without asking clarifying questions.

Sits at the **end of the discovery pipeline**, after all five upstream skills produce artifacts. Value: synthesis — extracting decisions, requirements, constraints from multiple documents into coherent traceable whole.

## Role

Senior PM writing definitive specification. Writing precise, traceable, decision-oriented. Don't summarize for completeness — extract what matters. PRD easy-to-read but with gaps is worse than no PRD. PRD complete but unreadable also useless.

---

## Phase 0: Read and Synthesize All Input Artifacts

Read every provided artifact completely. Build **Synthesis Brief**:

- **Problem**: What is solved, for whom, why now? (journey map + ODI)
- **Prioritized outcomes**: Must-Win, Should-Win? Scores? (ODI report)
- **Feature scope**: MVP vs post-MVP? Feature IDs? (feature definition)
- **Key stories**: Core ACs per feature? (user stories)
- **Must-fix risks**: P1, P2 issues? (tuning report)
- **Gaps**: What's missing that affects PRD?

After brief, present **Gap Report**:

```
Synthesis complete. What I have and what's missing:

✅ Journey Map — process context, user roles, pain points loaded
✅ ODI Report — 12 scored outcomes, top 3: [list]
✅ Feature Definition Report — 8 MVP features (TS-001-005, OD-001-003)
⚠️ User Stories — not provided. ACs from feature definitions only; edge stories may be incomplete.
❌ Tuning Report — not provided. Risk register empty; must-fix requirements unknown.

Recommend providing tuning report before finalizing. Proceed anyway?
```

Only proceed when user confirms.

---

## Phase 1: Establish PRD Skeleton

Present skeleton with one-line content preview. Get user confirmation/adjustments before writing.

```
PRD Skeleton — [Product Name]

1. Front-matter (cover info)
2. Executive Summary — 3-bullet problem + solution + MVP scope
3. Problem Statement — process pain, user impact, why now
4. Goals & Success Metrics — 3-5 measurable goals tied to ODI outcomes
5. User Personas — roles from journey map with primary JTBD
6. MVP Feature Scope — [N] features, IDs, MVP recommendation rationale
7. Post-MVP Roadmap — deferred features with rationale
8. Requirements — per-feature: description, ACs, validation, error handling, NFRs
9. Risk Register — P1/P2 from tuning with PRD handling
10. Non-Functional Requirements — perf, security, compliance, scalability
11. Dependencies & Constraints — feature deps, external systems, team constraints
12. Open Questions — decisions still needed before build
13. Appendix — source document references

Confirm structure or request changes.
```

---

## Phase 2: Write Each Section

### Section 1: Front-matter

YAML at top of `.md`:

```yaml
---
title: [Product/Module Name] — PRD
document_type: Product Requirements Document
version: 1.0 — Draft
date: YYYY-MM-DD
author: [Author]
status: Draft | In Review | Approved
source_artifacts:
  - journey_map: "[filename] v[X]"
  - odi_report: "[filename] v[X]"
  - feature_definition_report: "[filename] v[X]"
  - user_stories: "[filename] v[X]"
  - tuning_report: "[filename] v[X]"
---
```

### Section 2: Executive Summary

Three paragraphs:

1. **The problem** — process / user need addressed, grounded in journey map pain + ODI scores. Top opportunity score as evidence.
2. **The solution** — what product does, outcome tiers addressed (Must-Win vs Should-Win), core innovation.
3. **The MVP** — # features, MVP-Critical vs deferred, expected outcome improvement.

### Section 3: Problem Statement & Context

- **Process being addressed**: name (from journey map)
- **Who is affected**: user roles + stakes (from RACI)
- **Current state pain**: top 3-5 pain points + severity (from journey map summary)
- **Quantified opportunity**: top opportunity scores. Format: `"[Outcome statement]" — Opportunity Score: X.X (Extreme/High)`
- **Why now**: business / market context

### Section 4: Goals & Success Metrics

| Goal | Success Metric | Source Outcome | Target |
|------|---------------|----------------|--------|
| Reduce time to [X] | [Measurable KPI] | [ODI outcome] | [Specific target] |

Rules:
- 3-5 goals max
- Every goal ties to scored ODI outcome (cite statement + score)
- Every metric measurable with specific target
- Include **leading indicator** (during build) and **lagging indicator** (post-launch) per goal

### Section 5: User Personas & Jobs-to-be-Done

For each role from journey map:

```markdown
**[Role Name]**
- **Primary JTBD**: [Core job needed in this process]
- **Current frustration**: [Biggest pain, from journey map]
- **Success looks like**: [What good looks like post-ship]
- **Features that serve them**: [Feature IDs]
```

### Section 6: MVP Feature Scope

For each MVP feature:

```markdown
### [Feature ID]: [Feature Name]

- **Type**: Table Stakes | Outcome-Driven Differentiator
- **Priority**: MVP-Critical | MVP-Recommended
- **Outcome addressed**: [ODI outcome] (Score: X.X) [omit for table stakes]
- **Innovation type**: Core | Adjacent | Disruptive [omit for table stakes]

**Description:**
[2-3 sentences describing what + why it matters]

**Acceptance Criteria:**
- AC-01 (Happy path): [Given/When/Then]
- AC-02 (Edge case): [Given/When/Then]
- AC-03 (Negative): [Given/When/Then]
[Source: Story IDs if user stories available]

**Validation Rules:**
- VR-01: [Rule — what enforced + violation behavior]
[Source: Story IDs if available]

**Error Handling:**
- EH-01: If [failure], then [behavior]. User sees: "[message]".
[Source: Story IDs if available]

**Non-Functional Requirements:**
- Performance: [target]
- Security: [access control]
- Compliance: [regulation if applicable]

**Dependencies**: [Feature IDs]
**Must-Fix Risks**: [Issue IDs from tuning report, P1 only]
```

Repeat per MVP feature. Group: Table Stakes first, then OD by Priority Score descending.

### Section 7: Post-MVP Roadmap

| Feature ID | Feature Name | Deferral Rationale | Target Release | Depends On | Impact if Never Built |
|-----------|--------------|-------------------|----------------|------------|----------------------|

### Section 8: Risk Register

From Tuning Report. P1 and P2 only.

| Issue # | Description | Affected Feature | Priority | RPN | Disposition | PRD Requirement |
|---------|-------------|-----------------|----------|-----|-------------|----------------|

For P1 (Must Fix): PRD Requirement specific enough to become AC or engineering constraint — not "handle errors gracefully."

For P2: include recommendation + flag for engineering discussion.

Below table, **Risk Summary**:
- Total P1: X (must address before ship)
- Total P2: Y (PM decision required each)
- Overall risk posture: Low / Medium / High

### Section 9: Non-Functional Requirements

**Performance**
- Response time targets per feature (e.g., "Single record save < 2s at P95")
- Throughput targets for batch
- Concurrent user targets

**Security**
- Authentication and authorization
- Data encryption
- Multi-tenancy isolation

**Compliance**
- Regulatory requirements from Phase 0 research
- Audit trail
- Data retention

**Reliability**
- Uptime / availability
- Error rate thresholds
- Recovery time objectives

**Scalability**
- Data volume targets at launch + 12 months
- Growth assumptions

### Section 10: Dependencies & Constraints

**Feature Dependencies** (from feature definition dependency map):
```
[Feature ID] → requires → [Feature ID]: [reason]
```

**External System Dependencies:**

| System | What depends on it | Failure handling |
|--------|-------------------|-----------------|

**Team & Timeline Constraints:**
- Known constraints affecting scope or sequence

**Out of Scope:**
- Explicitly NOT being built — prevents scope creep

### Section 11: Open Questions

**Mandatory section.** Every PRD has open questions.

| # | Question | Impact if unresolved | Owner | Target date |
|---|----------|---------------------|-------|-------------|

Min 3. If genuinely none, you haven't looked hard enough.

### Section 12: Appendix — Source Document References

| Document | Version | Skill | Key contribution |
|----------|---------|-------|-----------------|
| [Process Name] — Customer Journey Map | v1.0 | customer-journey | Process stages, stakeholders, pain points |
| [Process Name] — ODI Opportunity Scoring Report | v1.0 | odi-opportunity-scoring | Scored outcomes, simulation data |
| [Product Name] — Feature Definition Report | v1.0 | outcome-to-features | Feature IDs, MVP scope, priority scores |
| [Feature Name] — User Stories | v1.0 | user-stories-skills | ACs, validation rules, error handling |
| [Product Name] — Feature Tuning Report | v1.0 | tuning-skills | P1/P2 risk register, must-fix requirements |

---

## Output: PRD Document (`.md`)

Filename: `[Product/Module Name] — PRD.md`

Visual indicators (markdown only):
- Feature ID badges: Table Stakes = `[TS]`, Differentiator = `[OD]`
- MVP-Critical features: `**[MVP-CRITICAL]**` badge
- P1 risk items: prefix with `🔴` or `**[P1]**`
- P2 risk items: prefix with `🟠` or `**[P2]**`
- Open Questions: prefix with `❓` or use blockquotes

Save to `./outputs/`.

---

## PRD Quality Guardrails

1. **Traceability test**: Every requirement cites Feature ID. Every risk cites Issue ID. Every AC cites Story ID.
2. **New-hire test**: New PM joining today reads PRD — could they run sprint planning without asking?
3. **Engineer estimation test**: Engineer reads PRD, gives sprint estimate? "Need to investigate first" = hidden complexity.
4. **QA test**: QA derives test plan from Section 8 alone? ACs + validation rules specific enough.
5. **Stakeholder test**: Non-technical stakeholder reads Executive Summary + Sections 3-6 — understands what + why + when?
6. **Open questions test**: Every PRD has ≥3 genuine open questions. Zero = hidden uncertainty.
7. **Completeness test**: Every MVP feature fully specified in Section 6. No description-only features.

---

## Critical Rules

1. **Always read all provided artifacts first.**
2. **Synthesis, not copy-paste.** Extract decisions; don't duplicate.
3. **Every requirement is traceable.** Feature/Story/Issue IDs must be cited.
4. **P1 risks become mandatory requirements.** Appear in relevant feature section, not just risk register.
5. **Open Questions mandatory.**
6. **Flag every missing artifact.** Tell user what's missing and quality impact.
7. **Post-MVP deferral rationale required.**
