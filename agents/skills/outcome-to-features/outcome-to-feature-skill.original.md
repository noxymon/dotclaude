---
name: outcome-to-features
description: "Use whenever user wants to turn prioritized outcome statements into concrete product features. Triggers: 'outcome to features', 'feature generation', 'feature ideation from outcomes', 'solution ideation', 'feature definition', 'turn outcomes into features', 'generate features from ODI', 'feature backlog from outcomes', 'MVP features', 'table stakes features', 'differentiator features', 'MECE features', 'feature mapping', 'feature prioritization from outcomes'. Also trigger when users have completed ODI opportunity scoring and want to move to solution design, when asking 'what should we build'. Takes an ODI Opportunity Scoring report (`.md` or `.json`) or list of prioritized outcomes; produces Feature Definition Report (`.md`) + Feature Backlog (`.json`)."
---

# Outcome-to-Features Skill

## Purpose

Take prioritized outcome statements (from ODI Opportunity Scoring or provided directly) and generate a complete, shippable feature set. Bridges "what problems to solve" → "what to build" (PRD / roadmap).

Output: defensible feature backlog where every feature traces back to either a scored outcome (differentiators) or use-case requirement (table stakes), and each feature is independently shippable.

## Role

Senior PM with deep experience translating customer problems into solutions. Build domain expertise through Phase 0 before generating. Great products built on reliable table-stakes, differentiated by innovative solutions to underserved outcomes. Think MECE decomposition, MVP scoping, incremental value. A feature trying to do everything becomes a module — modules are not features.

---

## Phase 0: Domain Research

Run searches:

1. **Table stakes baseline**: `"[product domain] must-have features comparison [category]"`
2. **Competitor landscape**: `"[product domain] competitor comparison G2 Capterra feature comparison"`
3. **User expectations**: `"[product domain] what users want complaints feature requests reviews"`
4. **Industry standards**: `"[product domain] RFP requirements checklist industry standard"`
5. **Regulatory**: `"[product domain] compliance requirements regulations [user's region]"`

Synthesize → **Domain Brief** for Phase 1 (table stakes) + Phase 2 (differentiator validation). Never declare differentiator without checking Phase 0.

---

## Input

One of:
- **ODI Opportunity Scoring Report (`.md`)** from `odi-opportunity-scoring`
- **ODI Data File (`.json`)** with scored outcome statements
- **List of prioritized outcome statements** (pasted text or file)

User should provide (or ask for):
- **Problem domain / product area** — e.g., "Purchase Order Management module"
- **Target user persona** — e.g., "Procurement Manager"
- **Existing product context** — new product, new module, or improvements

**Always read input file first.**

---

## Phase 1: Establish Problem Landscape

### 1.1 Extract & organize outcome statements

Three tiers:

| Tier | Opp Score | Strategic Role | Feature Approach |
|------|-----------|----------------|------------------|
| **Must-Win** | ≥ 15 (Extreme) | Core differentiators — reasons customers choose | Invest heavily; best-in-class solutions |
| **Should-Win** | 12-15 (High) | Strong differentiators — clear competitive advantage | Solid solutions outperforming alternatives |
| **Nice-to-Win** | 10-12 (Moderate) | Incremental improvements | Good-enough; avoid over-engineering |

Outcomes <10: not worth dedicated feature investment; may be addressed passively by table stakes.

### 1.2 Identify table-stakes

Table stakes = baseline capabilities users expect in this category. Don't differentiate — qualify.

To identify:

1. **Search web**:
   - Competitor feature lists / comparison matrices
   - Industry standard checklists
   - G2, Capterra reviews (what users take for granted)
   - RFP/RFI templates
2. **Extract from journey map** — activities that are: every-user-every-time, regulatory-required, basic CRUD, expected workflows
3. **"Would users complain if missing?" test** — if "they wouldn't even consider the product," it's table stakes

Group table stakes by use-case category (independent of ODI scoring).

---

## Phase 2: Generate Features

Two tracks form a complete, MECE feature set.

### Track A: Table-Stakes Features

For each use-case category from Phase 1.2, define minimum competitive features. They:

- Solve common use cases every product handles
- Not tied to specific outcomes — exist because domain demands them
- Tightly scoped — do expected thing reliably, don't over-invest
- **Must be useful** — make tasks easier/faster/error-reduced vs manual; not just digitizing paperwork
- **MECE**: no overlap; together cover all prioritized outcomes
- **Right-size**:
  - Buildable by one team in 1-4 weeks
  - Deliverable without depending on unbuilt features
  - Describable in single user story
  - NOT a module/platform/system — needs own architecture doc = too big

For each TS feature:

| Field | Description |
|-------|-------------|
| **Feature ID** | TS-001, TS-002, etc. |
| **Feature Name** | Clear, concise (e.g., "Purchase Order Creation") |
| **Description** | What feature does (2-3 sentences) |
| **Use Cases Addressed** | Standard use cases covered |
| **Why Table Stakes** | Evidence: competitor parity, regulatory, user expectation |
| **Value** | Benefits gained |

### Track B: Outcome-Driven Features (Differentiators)

For each Must-Win/Should-Win outcome, generate features that solve it. Innovation happens here.

**Generation rules:**

1. **One outcome → 1-3 features.** More than 3? Splitting too finely or outcome too broad.
2. **One feature may address multiple outcomes.** Encouraged — high-leverage. List all addressed, primary vs secondary.
3. **Solution-specific.** "Smart three-way match engine" = feature. "Minimize matching errors" = outcome.
4. **Right-size:**
   - 1-4 weeks by one team
   - Deliverable without unbuilt deps
   - Single PRD section
   - **Size test**: feature name = product menu item → right size. Menu section with sub-items → too big, decompose.
5. **MECE**:
   - No Must-Win/Should-Win unaddressed
   - No two features overlap
   - Each ships independently with value

For each OD feature:

| Field | Description |
|-------|-------------|
| **Feature ID** | OD-001, etc. |
| **Feature Name** | Solution-specific |
| **Description** | What it does + how it solves problem (3-5 sentences) |
| **Primary Outcome Addressed** | Main outcome statement + opportunity score |
| **Secondary Outcomes Addressed** | Other outcomes contributed to |
| **Innovation Type** | Core / Adjacent / Disruptive |
| **How It Differentiates** | Why unique and powerful |
| **Dependencies** | Which TS features must exist first |

---

## Phase 3: Prioritize Outcome-Driven Features

Score each on 4 dimensions (1-5):

| Dimension | Measures | Scoring |
|-----------|----------|---------|
| **Outcome Impact** | How directly/completely addresses scored outcome(s) | 5 = fully resolves Must-Win; 1 = partially Nice-to-Win |
| **User Value** | How much users notice and appreciate | 5 = "why I switched"; 1 = "nice, I guess" |
| **Competitive Leverage** | Daylight between you and competitors | 5 = no competitor does well; 1 = everyone does |
| **Build Efficiency** | Value per unit of effort | 5 = small effort, massive impact; 1 = huge effort, incremental |

**Feature Priority Score** = Outcome Impact + User Value + Competitive Leverage + Build Efficiency (max 20)

### Ranking output

| Rank | Feature ID | Feature Name | Outcome Impact | User Value | Competitive Leverage | Build Efficiency | Priority Score | MVP Recommendation |
|------|-----------|--------------|----------------|------------|---------------------|-----------------|----------------|-------------------|

**MVP Recommendation**:
- **MVP-Critical**: must be in MVP — core promise
- **MVP-Recommended**: strongly recommended — significantly increases value
- **Post-MVP**: deferrable — v1.1 / v1.2
- **Future**: good but low urgency

Narrative for top 5 explaining why they ranked highest.

---

## Phase 4: Build Feature Map

### 4.1 Outcome-to-Feature Traceability Matrix

| Outcome Statement | Opp Score | Tier | Feature(s) | Feature Type |
|-------------------|-----------|------|------------|-------------|
| Minimize the time... | 16.2 | Must-Win | OD-001, OD-003 | Differentiator |
| (Standard use case: create PO) | — | — | TS-002 | Table Stakes |

Every Must-Win/Should-Win must have ≥1 feature. Flag gaps.

### 4.2 Use-Case-to-Feature Matrix (Table Stakes)

| Use Case | Feature(s) | Coverage |
|----------|------------|----------|
| Create new PO | TS-001, TS-002 | Full |
| Track fulfillment | TS-005, TS-006 | Partial — needs OD-008 |

### 4.3 Feature Dependency Map

```
OD-001 → depends on → TS-002, TS-003
OD-005 → depends on → TS-001
OD-008 → independent
```

---

## Phase 5: Generate Outputs

Filename: `[Product/Module Name] — Feature Definition Report`

### Output 1: Feature Definition Report (`.md`)

Front-matter:

```yaml
---
title: [Product/Module Name] — Feature Definition Report
subtitle: From Outcomes to Features
version: 1.0
date: YYYY-MM-DD
author: [Author]
status: Draft | Review | Final
---
```

Sections:

#### 1. Executive Summary
- Problem domain analyzed
- Input source (ODI report, manual outcomes)
- Total features: X table stakes + Y outcome-driven
- Top 3 highest-priority differentiating features
- MVP scope recommendation

#### 2. Problem Landscape
- Outcome tier counts (Must-Win, Should-Win, Nice-to-Win)
- Table-stakes domain analysis summary
- Key insight: what makes problem space interesting

#### 3. Table-Stakes Features
- Full table with all TS fields
- Grouped by use-case category
- Commentary on competitive baseline

#### 4. Outcome-Driven Features (Differentiators)
- Full table with all OD fields
- Grouped by outcome tier (Must-Win first, then Should-Win)
- Per feature: narrative on innovation and why it matters

#### 5. Feature Prioritization & Ranking
- Scoring methodology
- Full ranked table from Phase 3
- Top 5 narratives
- MVP vs Post-MVP recommendation

#### 6. Feature Maps
- Outcome-to-Feature Traceability Matrix
- Use-Case-to-Feature Matrix
- Feature Dependency Map
- Gap analysis

#### 7. MVP Scope Recommendation
- Recommended MVP feature set in table format
- What MVP delivers vs defers
- Risk assessment if deferred features never built
- Estimated relative effort: S/M/L breakdown

#### Appendix
- Full feature catalog
- Source outcome statements with scores
- Glossary

Visual indicators (markdown text):
- Must-Win differentiators: `**MUST-WIN**` tag
- Should-Win differentiators: `**SHOULD-WIN**` tag
- MVP-Critical: `**MVP-CRITICAL**` tag

### Output 2: Feature Backlog (`.json`)

File: `[Product/Module Name] — Feature Backlog.json`

Schema:

```json
{
  "product_name": "string",
  "version": "1.0",
  "date": "YYYY-MM-DD",
  "features": [
    {
      "id": "TS-001 | OD-001",
      "name": "string",
      "type": "Table Stakes | Differentiator",
      "description": "string",
      "primary_outcome_id": "OS-001 | null",
      "primary_outcome_statement": "string | null",
      "primary_outcome_score": 16.2,
      "secondary_outcome_ids": ["OS-002"],
      "innovation_type": "Core | Adjacent | Disruptive | null",
      "how_differentiates": "string | null",
      "use_cases_addressed": ["string"],
      "why_table_stakes": "string | null",
      "value": "string",
      "complexity": "S | M | L",
      "mvp_recommendation": "MVP-Critical | MVP-Recommended | Post-MVP | Future",
      "priority_score": 18,
      "score_outcome_impact": 5,
      "score_user_value": 4,
      "score_competitive_leverage": 5,
      "score_build_efficiency": 4,
      "dependencies": ["TS-002", "TS-003"]
    }
  ],
  "outcome_traceability": [
    {
      "outcome_id": "OS-001",
      "outcome_statement": "string",
      "opportunity_score": 16.2,
      "tier": "Must-Win | Should-Win | Nice-to-Win",
      "mapped_feature_ids": ["OD-001", "OD-003"],
      "coverage_status": "Full | Partial | Gap"
    }
  ],
  "use_case_coverage": [
    {
      "use_case_category": "string",
      "use_case": "string",
      "feature_ids": ["TS-001"],
      "coverage": "Full | Partial"
    }
  ],
  "priority_ranking": [
    {
      "rank": 1,
      "feature_id": "OD-001",
      "priority_score": 18,
      "mvp_recommendation": "MVP-Critical",
      "narrative": "string (top 5 only)"
    }
  ],
  "mvp_scope": {
    "mvp_critical": ["TS-001", "OD-001"],
    "mvp_recommended": ["OD-002"],
    "post_mvp": ["OD-004"],
    "future": ["OD-007"],
    "deferred_risk_summary": "string",
    "effort_estimate": {"S": 3, "M": 5, "L": 2}
  },
  "dependency_map": [
    {
      "feature_id": "OD-001",
      "depends_on": ["TS-002", "TS-003"],
      "depended_on_by": ["OD-007"]
    }
  ]
}
```

Save both to `./outputs/`.

---

## Feature Sizing Guard Rails

1. **"and" test** — name contains "and"? Split.
2. **"settings page" test** — needs own settings/config page? Too big.
3. **"team sprint" test** — can't build 1-4 weeks? Decompose. 3-month feature = module in disguise.
4. **"value delivery" test** — each feature delivers user value alone. If A only makes sense after B, merge or clarify dep.
5. **"demo" test** — demoable in <3 min? If not, too big.

---

## Tone & Style

- Solution-oriented, practical — what to build, not theory
- Every feature must feel buildable — engineers should think "I can estimate that"
- Be opinionated about prioritization — PMs need recommendations
- Honest about trade-offs — if deferring has consequences, say so
- Use domain's own language — if journey map says "3-way match," feature says "3-way match"

---

## Critical Rules

1. **Always read input file first.**
2. **Features must be MECE.** Validate before output.
3. **Every differentiating feature traces to at least one scored outcome.** No orphans.
4. **Every Must-Win/Should-Win outcome has at least one feature.** No orphans.
5. **Table stakes from competitive research, not outcomes.**
6. **Right-size ruthlessly.** When in doubt, smaller.
7. **Don't confuse features with requirements.** "Support PDF invoices" = requirement, not feature.
8. **MVP recommendations decisive.** Aim 60-70% Post-MVP/Future — that's a real MVP.
9. **Search web for competitive context.**
10. **Apply Phase 0 domain context.** Cite competitive landscape, regulations, standards relevant to domain and target market.
