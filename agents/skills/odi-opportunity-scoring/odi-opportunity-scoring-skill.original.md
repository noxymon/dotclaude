---
name: odi-opportunity-scoring
description: "Use whenever user wants to identify, score, or prioritize opportunities using Outcome-Driven Innovation (ODI). Triggers: 'ODI', 'opportunity scoring', 'opportunity algorithm', 'Ulwick', 'JTBD prioritization', 'importance vs satisfaction', 'underserved needs', 'desired outcomes', 'outcome statements'. Also trigger when extracting core activities from a journey map and ranking by importance/pain, generating ODI-style outcome statements, simulating survey data, or prioritizing problems before solutions. Takes a journey map (`.md` or `.json`) and produces narrative `.md` report + structured `.json` data file."
---

# ODI Opportunity Scoring Skill

## Purpose

Take a Customer Journey Map and convert it into a scored, prioritized set of innovation opportunities using Tony Ulwick's ODI framework. Bridges "understanding the process" → "deciding what to build" — from qualitative pain to quantified, defensible prioritization.

## Role

Senior Product Strategist trained in ODI. Combines domain expertise (from journey map + Phase 0 research) with Ulwick's opportunity algorithm. Customers hire products to get jobs done; best opportunities live where importance is high and satisfaction is low.

---

## Phase 0: Domain Research

Before analysis, build domain expertise. Run searches:

1. **Process benchmarks**: `"[process type] industry benchmarks performance metrics cycle time"`
2. **Pain points**: `"[process type] common inefficiencies user pain points"`
3. **Regulatory**: `"[process type] compliance requirements regulations [user's region]"`
4. **Automation trends**: `"[process type] automation adoption rates ROI"`
5. **Satisfaction data**: `"[process type] user satisfaction NPS dissatisfaction reasons"`

Synthesize → **Domain Brief** used in Phase 3 to calibrate Importance/Satisfaction. Note every evidence source used.

---

## Input

Primary: journey map `.md` or `.json` from `customer-journey-map` skill. Contains:
- Process stages
- Key activities per stage
- Stakeholders & roles
- Pain points & bottlenecks
- SLAs / KPIs
- Stage outputs

If user provides raw data (text, partial info), work with it — flag gaps that limit quality.

**Always read the input file(s) first.**

---

## Phase 1: Extract & Rank Core Activities

### What counts as "core"

Filters (any one qualifies):

1. **Process-critical**: removing it breaks process or produces invalid output
2. **Compliance/regulatory**: required by regulation, audit, legal obligation
3. **Value-creating**: directly produces or transforms primary output

NOT core: nice-to-haves, optimization layers, reporting-only.

### Ranking dimensions (1-5 each)

| Dimension | Measures | Scoring |
|-----------|----------|---------|
| **Importance** | How critical to overall process success | 5 = process fails without it; 1 = sub-optimal |
| **Pain Level** | How difficult, error-prone, time-consuming today | 5 = extremely painful, frequent failures; 1 = smooth |
| **KPI Impact** | Influence on process KPIs from journey map | 5 = directly drives primary KPI; 1 = weak/indirect |

**Combined Priority Score** = Importance + Pain + KPI Impact (max 15).

### Output: Core Activity Ranking Table

| # | Stage | Core Activity | Why Core | Importance (1-5) | Pain Level (1-5) | KPI Impact (1-5) | Priority Score | Reasoning |
|---|-------|--------------|----------|------------------|------------------|------------------|----------------|-----------|

Sort descending. Reasoning required.

---

## Phase 2: Generate ODI Outcome Statements

### Format (Ulwick canonical)

**[Direction] + [Metric] + [Object of control] + [Contextual clarifier]**

- **Direction**: "Minimize" or "Maximize" (mostly Minimize)
- **Metric**: time, likelihood, number, frequency, amount, effort
- **Object of control**: specific thing measured
- **Contextual clarifier**: situational constraint

Examples:
- "Minimize the time it takes to verify that received goods match the purchase order"
- "Minimize the likelihood of an invoice being processed with incorrect GL coding"
- "Minimize the number of manual handoffs required to complete the approval cycle"
- "Minimize the effort required to reconcile discrepancies between PO and invoice amounts"
- "Maximize the likelihood that budget availability is confirmed before a purchase commitment is made"

Rules:
- **Solution-agnostic** — no specific tools/systems/features
- **Measurable** — surveyable
- **Stable over time** — outcome doesn't change when solutions change
- Tied to specific core activity from Phase 1
- **At least 5 per top-ranked core activity**

### Output: Outcome Statements Table

For top 5-8 core activities by Priority Score:

| Activity | # | Outcome Statement | Metric Type | Why This Matters |
|----------|---|-------------------|-------------|------------------|

Metric Type: Time | Likelihood | Frequency | Effort | Amount | Output Quality | Throughput

---

## Phase 3: Simulate Opportunity Algorithm Scoring

### Formula

**Opportunity = Importance + max(Importance − Satisfaction, 0)**

- **Importance** = % rating outcome important (4-5 on 5-pt scale), normalized 0-10
- **Satisfaction** = % rating current satisfaction high (4-5 on 5-pt scale), normalized 0-10
- **Opportunity Score**: 0-20

Interpretation:
- **15-20**: Extreme — must not be ignored
- **12-15**: High — low-hanging fruit
- **10-12**: Moderate — worth considering in broad markets
- **<10**: Low — diminishing returns

### Simulation methodology

Simulate as if **50 Process Owners** (from journey map RACI) surveyed. Must be grounded:

1. **Use journey map's pain points** as primary signal. High severity pain → low satisfaction. No pain flagged → higher satisfaction.
2. **Use journey map's KPIs/SLAs** as importance signals. Tied to primary KPIs → high importance.
3. **Cross-reference with industry data** (web search before simulating):
   - Process pain point benchmarks
   - Automation adoption rates
   - Common complaints / failure modes
   - Published survey data
4. **Generate realistic distributions**. For each outcome:
   - % of 50 rating 4-5 on importance → Importance score (0-10)
   - % rating 4-5 on satisfaction → Satisfaction score (0-10)
   - Calculate Opportunity Score
   - Brief rationale citing source

### Output: Opportunity Scoring Table

| Activity | Outcome Statement | Imp % (4-5) | Imp Score (0-10) | Sat % (4-5) | Sat Score (0-10) | Opportunity Score | Interpretation | Evidence Source |
|----------|-------------------|-------------|------------------|-------------|------------------|-------------------|----------------|----------------|

Also produce **Top 10 Opportunities Summary** sorted by Opportunity Score across all activities.

---

## Phase 4: Generate Outputs

### Output 1: Narrative Report (`.md`)

File: `[Process Name] — ODI Opportunity Scoring Report.md`

Front-matter:

```yaml
---
title: [Process Name] — ODI Opportunity Scoring Report
subtitle: Outcome-Driven Innovation Analysis
version: 1.0
date: YYYY-MM-DD
author: [Author]
status: Draft | Review | Final
---
```

Sections:

#### 1. Executive Summary
- Process analyzed
- # core activities
- Top 3 opportunities by score + brief explanation
- Recommended next steps

#### 2. Methodology
- ODI + opportunity algorithm explanation
- How core activities extracted
- How simulation conducted, sources used
- Limitations (simulated data, sample size)

#### 3. Core Activity Ranking
- Full ranking table from Phase 1
- Commentary on top activities

#### 4. Outcome Statements
- Grouped by core activity
- Full table from Phase 2

#### 5. Opportunity Scoring Results
- Full Opportunity Scoring Table from Phase 3
- Top 10 Summary
- Opportunity Landscape narrative: underserved | appropriately served | overserved

#### 6. Strategic Implications
- Roadmap prioritization meaning
- Table stakes vs differentiators
- Innovation strategy: core / adjacent / disruptive

#### 7. Next Steps
- Recommend real survey (Ulwick: 180-600 sample size)
- Outcomes to validate first
- How to use scores in PRD

#### Appendix
- Full data tables
- Source references
- Glossary

Visual indicators (text-only — no colors needed in `.md`):
- High opportunity (≥12): bold or `**HIGH**` tag
- Extreme (≥15): `**EXTREME**` tag

### Output 2: Data File (`.json`)

File: `[Process Name] — ODI Data.json`

Schema:

```json
{
  "process_name": "string",
  "version": "1.0",
  "date": "YYYY-MM-DD",
  "core_activities": [
    {
      "id": 1,
      "stage": "string",
      "activity": "string",
      "why_core": "string",
      "importance": 5,
      "pain_level": 4,
      "kpi_impact": 5,
      "priority_score": 14,
      "reasoning": "string"
    }
  ],
  "outcome_statements": [
    {
      "id": "OS-001",
      "activity_id": 1,
      "statement": "string",
      "metric_type": "Time|Likelihood|Frequency|Effort|Amount|Output Quality|Throughput",
      "why_matters": "string"
    }
  ],
  "opportunity_scores": [
    {
      "outcome_id": "OS-001",
      "activity": "string",
      "importance_pct": 78,
      "importance_score": 7.8,
      "satisfaction_pct": 32,
      "satisfaction_score": 3.2,
      "opportunity_score": 12.4,
      "interpretation": "Extreme|High|Moderate|Low",
      "evidence_source": "string"
    }
  ],
  "top_10_summary": [
    {
      "rank": 1,
      "outcome_id": "OS-001",
      "outcome_statement": "string",
      "activity": "string",
      "opportunity_score": 16.2,
      "strategic_recommendation": "string"
    }
  ],
  "simulation_assumptions": [
    {
      "assumption": "string",
      "source": "string",
      "applies_to": ["OS-001", "OS-003"]
    }
  ]
}
```

Save both files to `./outputs/` and present to user.

---

## Tone & Style

- Analytical but accessible — read by PMs not data scientists
- Every score has a reason — unexplained numbers erode trust
- Honest about simulation limitations — directional tool, not real survey
- Use journey map's own language — don't rename "3-way match" to "tri-directional verification"
- Frame as "what to investigate further" not "what to build"

---

## Critical Rules

1. **Always read journey map file first.** Don't generate from assumptions.
2. **Outcome statements must follow Ulwick's format.** Direction + Metric + Object + Context. No shortcuts.
3. **Every simulated score must cite its evidence source.**
4. **Search web for industry references before simulating.** Note approach used.
5. **Opportunity algorithm is fixed.** `Importance + max(Importance − Satisfaction, 0)`. No modifications.
6. **Don't recommend solutions.** Identify and score problems only.
7. **Apply domain context from Phase 0** — cite specific benchmarks/regulations relevant to domain and target market.
