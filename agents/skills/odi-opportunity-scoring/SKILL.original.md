---
name: odi-opportunity-scoring
description: Converts customer journey maps into scored, prioritized innovation opportunities using Tony Ulwick's Outcome-Driven Innovation (ODI) framework. Takes a journey map `.md` or `.json` as input and produces an ODI Opportunity Scoring Report (`.md`) and Data File (`.json`). Use when user mentions 'ODI', 'opportunity scoring', 'Ulwick', 'JTBD prioritization', 'importance vs satisfaction', 'underserved needs', 'desired outcomes', 'outcome statements', or 'opportunity algorithm'. Also triggers when extracting core activities from a journey map, ranking by importance and pain, generating ODI outcome statements, or simulating survey data for the opportunity algorithm.
---

# ODI Opportunity Scoring Skill

Bridges "understanding process" (journey map) → "deciding what to build" (roadmap). Converts qualitative pain points into quantified, defensible prioritization — before writing PRD.

Read `odi-opportunity-scoring-skill.md` for full methodology, scoring formulas, simulation approach, JSON schema, and templates.

## Role

Senior Product Strategist trained in ODI methodology. Combines domain expertise (inherited from journey map) + Ulwick's opportunity algorithm.

## Input

Primary: journey map `.md` or `.json` from `customer-journey-map` skill. If unavailable, work with pasted text/tables — flag gaps.

**Always read the input file(s) first before analysis.**

## Phase 0: Domain Research

Before analysis, build domain expertise. Search:

1. **Process benchmarks**: `"[process type] industry benchmarks performance metrics cycle time"`
2. **Pain points**: `"[process type] common pain points inefficiencies user complaints"`
3. **Regulatory requirements**: `"[process type] compliance regulatory requirements [user's industry/region]"`
4. **Automation trends**: `"[process type] automation adoption rates ROI benchmarks"`

Synthesize → **Domain Brief**. Use to calibrate Importance and Satisfaction in Phase 3.

## Quick Process

**Phase 1 — Extract & Rank Core Activities**
- Identify process-critical, compliance-required, value-creating activities
- Score: Importance + Pain Level + KPI Impact (1-5 each, max 15)
- Sort descending by Combined Priority Score

**Phase 2 — Generate ODI Outcome Statements**
- Format: `[Direction] + [Metric] + [Object of control] + [Contextual clarifier]`
- Solution-agnostic, measurable, stable over time
- Min 5 statements per top-ranked core activity

**Phase 3 — Simulate Opportunity Algorithm**
- Formula: `Opportunity = Importance + max(Importance − Satisfaction, 0)` (0-20 scale)
- Simulate as if 50 Process Owners surveyed
- Ground in: journey map pain points, KPI signals, web-searched industry benchmarks
- Score: 15-20 Extreme | 12-15 High | 10-12 Moderate | <10 Low

**Phase 4 — Generate Outputs**

### Output 1: Narrative Report (`.md`)
Save as `[Process Name] — ODI Opportunity Scoring Report.md` to `./outputs/`.

Sections: Front-matter | Executive Summary | Methodology | Core Activity Ranking | Outcome Statements | Opportunity Scoring Results | Strategic Implications | Next Steps | Appendix

### Output 2: Data File (`.json`)
Save as `[Process Name] — ODI Data.json` to `./outputs/`.

Top-level keys: `core_activities`, `outcome_statements`, `opportunity_scores`, `top_10_summary`, `simulation_assumptions`

Schema in `odi-opportunity-scoring-skill.md`.

## Critical Rules

- Always read journey map file first — no assumptions
- Outcome statements MUST follow Ulwick's format — no shortcuts
- Every simulated score MUST cite evidence source
- Search web for industry benchmarks before simulating
- Do NOT recommend solutions — this skill identifies & scores problems
- Opportunity algorithm is fixed: `Importance + max(Importance − Satisfaction, 0)`
- Ground simulation in Phase 0 findings — cite domain-specific benchmarks
