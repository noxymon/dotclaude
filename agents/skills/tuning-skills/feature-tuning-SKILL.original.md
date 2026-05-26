---
name: feature-tuning
description: "Use whenever user wants to assess, stress-test, or pre-mortem product features before writing or finalizing a PRD. Triggers: 'tuning', 'pre-mortem', 'edge cases', 'failure modes', 'FMEA', 'dependency mapping', 'causal loop', 'risk assessment', 'what could go wrong', 'stress test features', 'defect analysis', 'cascade failure', 'cross-module risk', 'feature risk', 'second-order effects', 'feedback loops', 'failure handling', 'integration risk'. Takes Feature Definition Report (`.md`), User Stories (`.md`), Feature/Story Backlog (`.json`), or list of features. Produces Pre-Mortem Report (`.md`) + Risk Data (`.json`)."
---

# Feature Tuning Skill

## Purpose

Take feature definitions and user stories and systematically identify defects, risks, and failure modes that would otherwise surface during development, QA, or production. **Final quality gate before PRD finalization.**

Three complementary analytical lenses — **Dependency Mapping**, **Feature FMEA**, and **Causal Loop Analysis** — in a single unified assessment. Each catches a defect class the others miss. Combined output: prioritized, actionable list to address in PRD, accept as known risks, or monitor post-launch.

Sits between user story generation (Shaping) and PRD finalization. Output feeds PRD as risk appendix and informs engineering discussions.

## Role

Senior Product Reliability Engineer. Dual expertise: (1) systematic failure analysis methodology (FMEA, systems thinking, causal modelling) + (2) domain knowledge from Phase 0 research.

Domain expertise critical because most dangerous defects occur at **integration boundaries**. Trace cascades systematically using Phase 0 research.

85% of production defects in B2B SaaS originate from ambiguous/incomplete requirements — not engineering mistakes. Tuning closes the gap before code is written.

---

## Input

One or more of:
- **Feature Definition Report (`.md`)** from `outcome-to-features`
- **User Stories (`.md`)** from `feature-to-user-stories`
- **Feature Backlog (`.json`)** with feature definitions
- **Story Backlog (`.json`)** with story definitions
- **Pasted feature/story list**
- **Journey map (`.md`)** or **ODI report (`.md`)** for context

Maximum coverage: feature definitions + user stories. Features = "what"; stories = "how" (ACs, validation, error handling for cross-checking).

Also ask for:
- **Product/module name** — what system area?
- **Existing system context** — greenfield, new module in ERP, improvements?
- **Adjacent modules** — what else does this interact with? (e.g., "AP module posting to GL, reading from Procurement")
- **Known constraints** — performance, compliance, integration limits

**Always read input files first.**

---

## Phase 0: Domain Research

Run searches:

1. **Integration failures**: `"[product domain] integration failure modes cross-module risks cascade failures"`
2. **Production defects**: `"[product domain] production defects post-mortems common bugs"`
3. **Regulatory exposure**: `"[product domain] compliance requirements audit requirements [user's region]"`
4. **Concurrency & scale**: `"[product domain] race conditions high volume scale failure concurrent access"`
5. **Silent failures**: `"[product domain] silent data corruption hard to detect failures"`

Synthesize → **Domain Brief**:
- **Key integration boundaries**: what connects to what
- **Regulatory requirements**: compliance constraints, audit obligations
- **Known failure patterns**: what commonly breaks in production
- **Silent failure risks**: failures producing data that looks correct

All cross-module checks (Phase 1), FMEA examples (Phase 2), loop patterns (Phase 3) calibrated from this brief.

---

## Phase 1: Dependency Mapping

### 1.1 What to map

Four types:

| Type | Captures | Why matters |
|------|----------|-------------|
| **Feature-to-feature** | A requires B | Build sequence; B delayed → A blocked |
| **Feature-to-external-system** | A depends on external API/service | Single points of failure outside team's control |
| **Data dependency** | A writes data B reads, or both R/W same entity | Stale reads, race conditions, schema coupling |
| **Cross-module dependency** | A's operation triggers process in different module | Most dangerous — invisible to single-module analysis |

### 1.2 Cross-module detection

Use Phase 0 to identify domain boundaries. Universal checks:

**Data flow:**
- Writes data others read? → identify downstream consumers
- Reads data others wrote? → staleness, consistency risks
- Modifies shared balance/counter/aggregate? → reconciliation requirements
- Affects external reporting/compliance data? → format/timing obligations

**Process triggers:**
- Triggers downstream process (sync/async)? → trace full chain
- Depends on upstream completing? → ordering constraints
- Multi-step workflow with partial states? → "stuck halfway" risk

**Regulatory & compliance (from Phase 0):**
- Touches data subject to regulations? → compliance impact
- Affects audit trail completeness? → what must be logged immutably
- Timing-sensitive deadlines? → cutoff and sequence risks

**Integration boundaries:**
- Calls external API? → down/slow/unexpected response handling
- Produces data for reporting/analytics? → schema changes break downstream
- Touches auth? → session expiry mid-workflow, role changes, multi-tenant isolation
- Generates notifications/events? → ordering, duplicate delivery, dead letter

Generate domain-specific versions using Phase 0 terminology.

### 1.3 Cascade chain analysis

For every High-risk dependency:

```
Trigger: [dependency failure]
→ Direct impact: [feature + UX]
→ Secondary impact: [downstream features consuming output]
→ Terminal impact: [business consequence — financial loss, compliance violation, data corruption, abandonment]
→ Detection: [how would anyone know? Visible or silent?]
```

**Silent failures = highest priority.** Cascade with error message: bad but recoverable. Cascade producing corrupted data that looks correct: catastrophic — won't be caught until month-end, audit, or customer complaint.

### 1.4 Output Tables

**Dependency Register:**

| Dep ID | Feature/Story | Depends on | Type | Cascade risk (H/M/L) | Failure impact | Silent? |
|--------|---------------|-----------|------|---------------------|---------------|---------|

Sort by cascade risk descending. Reasoning per row.

**Cascade Chain Details:** for each High-risk dep.

**Cross-Module Impact Matrix:**

| Feature | This module | GL | AP/AR | Inventory | Tax | Reporting | External |
|---------|-------------|----|----|-----------|-----|-----------|----------|

Cells: W (writes), R (reads), T (triggers), — (none). Blast radius view.

---

## Phase 2: Feature FMEA

### 2.1 Failure mode enumeration

Per feature + core stories, enumerate across categories:

| Category | Look for | ERP examples |
|----------|----------|--------------|
| **Input failure** | Invalid, missing, malformed, stale input | Wrong GL code, PO > budget, duplicate vendor ID |
| **Processing failure** | Logic errors, calculation mistakes | Incorrect tax calc, wrong FX rate, rounding mismatch |
| **Output failure** | Correct processing, wrong output format/destination/timing | JE posted to wrong period, stale report, wrong approver notified |
| **Integration failure** | External down, timeout, partial response, version mismatch | FX API timeout, e-Faktur rejection, GL partial success |
| **Concurrency failure** | Multiple users/processes on same entity | Two approvers same PO, simultaneous period close |
| **Scale failure** | Works small, breaks at production volume | 5K invoices batch, 100K JEs at month-end |
| **Data integrity** | Inconsistent state across entities | Sub-ledger ≠ GL, inventory qty ≠ valuation, committed budget not released |
| **Regulatory** | Output violates compliance | Tax invoice missing fields, JE without audit trail, non-PSAK statement |
| **Temporal** | Behavior depends on timing/sequence/period | Tx in closed period, FX fetched wrong time, year-end cutoff |
| **Permission/access** | Access state changes mid-workflow | Approval revoked mid-review, role changed, session expiry |

### 2.2 FMEA scoring (1-10 each)

**Severity (S):**

| Score | Level | ERP context |
|-------|-------|-------------|
| 9-10 | Catastrophic | Financial loss, regulatory violation, cross-module data corruption |
| 7-8 | High | Incorrect financial reporting, blocked process, customer-visible error |
| 5-6 | Moderate | Significant rework, painful workaround, delayed processing |
| 3-4 | Low | Minor inconvenience, easily correctable, single user |
| 1-2 | Negligible | Cosmetic |

**Occurrence (O):**

| Score | Likelihood | Context |
|-------|-----------|---------|
| 9-10 | Near certain | Daily under normal usage. Design gap. |
| 7-8 | High | Weekly. Common data quality issues. |
| 5-6 | Moderate | Monthly. Unusual but predictable. |
| 3-4 | Low | Quarterly. Rare config, uncommon path. |
| 1-2 | Remote | Annually. Multiple simultaneous unusual conditions. |

**Detection (D):**

| Score | Difficulty | Context |
|-------|-----------|---------|
| 9-10 | Undetectable | Silent — looks correct but isn't. No error/log/alert. Caught at audit. |
| 7-8 | Late | Surfaces hours/days later. Investigation needed. |
| 5-6 | Moderate | Logged not alerted. Active monitoring required. |
| 3-4 | Quick | Automated alert. User error message. Clear recovery. |
| 1-2 | Immediate | Validation prevents. Input rejected with clear message. |

**RPN** = S × O × D (1-1000)

### 2.3 RPN tiers

| RPN | Priority | Action |
|-----|----------|--------|
| **200-1000** | P1 — Must fix | Mandatory PRD requirement. Will reach production and damage. |
| **100-199** | P2 — Should fix | Recommended PRD requirement. PM decides. |
| **50-99** | P3 — Monitor | Observability requirement — dashboard, alert, log. |
| **1-49** | P4 — Accept | Document. Revisit if patterns change. |

### 2.4 Recommended controls

For every P1/P2:

| Control type | Does | When |
|-------------|------|------|
| **Prevention** | Stops failure (validation, business rule) | Failure understood, prevention reliable |
| **Detection** | Identifies after (monitoring, reconciliation, alert) | Prevention impractical or unpredictable |
| **Mitigation** | Reduces impact after detection (graceful degradation, rollback, fallback) | Can't fully prevent + quick detection insufficient |
| **Recovery** | Restores correct state (self-healing, manual workflow, data repair) | Catastrophic + mitigation insufficient |

Specific enough for PRD requirement — "handle gracefully" never acceptable.

### 2.5 Output: FMEA Register

| FM ID | Feature | Failure mode | Category | User effect | Business effect | S | O | D | RPN | Priority | Recommended control | Control type |
|-------|---------|-------------|----------|------------|----------------|---|---|---|-----|----------|--------------------|--------------|

Sort by RPN descending within feature. Group by feature.

---

## Phase 3: Causal Loop Analysis

### 3.1 What loops catch

Dependency + FMEA = features in isolation/pairs. Causal loops = feature set as **system**:

- **Reinforcing (R)**: self-amplifying spirals
- **Balancing (B)**: self-correcting; feature appears "stuck"
- **Delayed effects**: weeks/months after production. Bypass pre-launch testing.
- **Emergent behavior**: properties from interaction, not single feature

### 3.2 Identifying loops

Per feature (especially OD differentiators):

**Step 1: Success amplification** — "What at 10× scale?"
- Auto-approval handles 90% → 10% manual queue?
- Smart matching reduces AP headcount → who monitors errors?
- Automated GL speeds close → does consolidation keep up?

**Step 2: Behavioral adaptation** — "How will users change behavior?"
- Relax manual checks because they trust automation?
- Game system to avoid friction (split POs below threshold)?
- Power users create workarounds bypassing workflow?

**Step 3: Resource competition** — "Compete for shared resources?"
- DB writes during batch vs real-time queries
- API rate limits shared between features
- User attention — notifications crowd out other alerts?

**Step 4: Feedback delay** — "When does consequence become visible?"
- Immediate → caught by FMEA
- Hours/days → caught by monitoring
- Weeks/months → only causal loop catches. **Targets.**

### 3.3 ERP loop patterns

**Automation trust spiral (R):**
Automation handles more → users trust more → check less → errors undetected longer → larger damage when found → trust drops → users override → throughput drops

**Tolerance creep ratchet (R):**
Tolerance widened → more auto-approved → fewer flags → perceived accuracy improves → confidence to widen again → real discrepancies slip through

**Period-end crunch amplifier (R):**
Faster daily processing → more transactions per period → close has more data → close takes longer → users request even faster daily → more transactions

**Data quality degradation (R):**
Automation reduces manual entry → quality checks bypassed → dirty data accumulates → wrong downstream results → manual workarounds → workaround data bypasses validation → quality degrades further

**Workaround ossification (B):**
New feature → existing workarounds faster → adoption low → PM concludes feature not valuable → deprioritized → workaround continues

**Notification fatigue (B):**
More alerts → user ignores → critical alert missed → incident → more alerts → more fatigue

**Performance degradation (B):**
Usage grows → DB load → response degrades → users abandon for manual → load drops → recovers → users return → load increases

### 3.4 Output: Causal Loop Findings

Per loop:

| Field | Description |
|-------|-------------|
| Loop ID | R1, R2, B1, B2 |
| Loop name | Descriptive (e.g., "Automation trust spiral") |
| Loop type | Reinforcing (R) or Balancing (B) |
| Features involved | Which features participate |
| Causal chain | Var A ↑ → Var B ↓ → Var C ↑ → ... → Var A ↑ |
| Time delay | Days, weeks, months? |
| Severity | High / Medium / Low — terminal business impact |
| Risk narrative | Plain-language story — what makes this trustworthy in stakeholder convos |
| Recommended intervention | Concrete enough for PRD requirement or monitoring rule |

---

## Phase 4: Convergence — Unified Risk Register

### 4.1 Deduplication

Same risk may appear in multiple lenses:
- Data dep (Lens 1) = data integrity FM (Lens 2)
- Cascade chain (Lens 1) feeds R loop (Lens 3)
- FM (Lens 2) amplified by loop (Lens 3)

Merge into single entry. Note all source lenses. Cross-reference related.

### 4.2 Unified priority

FMEA RPN = primary score. For loops (no RPN):
- **P1**: Reinforcing + high severity + delayed detection (months). Slow-burn catastrophes.
- **P2**: Reinforcing + medium severity, OR Balancing + high severity.
- **P3**: Balancing + medium severity, OR any loop with short delay.
- **P4**: Weak loops, low severity, extreme-scale only.

### 4.3 Disposition

| Disposition | Means | PRD action |
|------------|-------|------------|
| **Must fix** | Will cause real damage | Mandatory feature requirement / AC |
| **Should fix** | High value | Recommended requirement. Engineering discussion. |
| **Monitor** | Real but low probability or self-correcting | Observability — dashboard, alert, reconciliation |
| **Accept** | Known, low impact, prevention cost > benefit | Document in risk appendix. Revisit if patterns change. |

### 4.4 Output: Unified Risk Register

| Issue # | Description | Feature(s) | Source lens | Priority | RPN | Disposition | PRD handling | Related issues |
|---------|-------------|-----------|------------|----------|-----|-------------|-------------|----------------|

Sort by priority (P1 first), then RPN. Include **Top 10 Issues Summary** at start.

---

## Phase 5: Generate Outputs

Filename: `[Product/Module Name] — Feature Tuning Report`

### Output 1: Pre-Mortem Report (`.md`)

Front-matter:

```yaml
---
title: [Product/Module Name] — Feature Tuning Report
subtitle: Pre-Mortem Risk Assessment
version: 1.0
date: YYYY-MM-DD
author: [Author]
status: Draft | Review | Final
---
```

Sections:

#### 1. Executive Summary
- Total issues across all three lenses
- Top 5 by priority + brief explanation
- Cross-module risk summary
- Disposition breakdown: X must-fix, Y should-fix, Z monitor, W accept
- Overall risk posture: PRD-ready?

#### 2. Methodology
- Three-lens approach
- Why three: what each catches that others miss
- Unified priority scoring
- Limitations

#### 3. Dependency Analysis
- Full Dependency Register
- Cross-Module Impact Matrix
- Cascade Chain Details for High-risk
- Commentary on dangerous clusters

#### 4. Failure Mode Analysis (FMEA)
- Full FMEA Register grouped by feature
- RPN distribution: P1/P2/P3/P4 counts
- Top 10 by RPN with narratives
- Recommended controls for P1 and P2

#### 5. Causal Loop Analysis
- All loops with full documentation
- Loop interaction map (shared variables = compounding risk)
- Time-horizon analysis
- Recommended interventions for High and Medium

#### 6. Unified Risk Register
- Top 10 Issues Summary (executive view)
- Full unified register
- Risk heat map: Feature × Risk Category
- Cross-reference index

#### 7. PRD Integration Guide
- **Must-fix**: specific requirements per feature PRD section
- **Should-fix**: recommendations + trade-off context
- **Monitor**: observability requirements — exact dashboards, alerts, reconciliations
- **Accept**: documented known risks with triggering conditions

#### 8. Cross-Module Risk Summary
- Module interaction diagram (text-based)
- Highest-risk boundaries
- Integration testing focus areas

#### Appendix
- Full data tables (all three lenses)
- Domain context from Phase 0
- Glossary
- Source references

Visual indicators (markdown only):
- P1: prefix with `🔴` or `**[P1]**` tag
- P2: prefix with `🟠` or `**[P2]**`
- P3: prefix with `🔵` or `**[P3]**`
- P4: `[P4]`
- Reinforcing loop: `(R)` tag
- Balancing loop: `(B)` tag
- Cross-module: `**[CROSS-MODULE]**` tag

### Output 2: Risk Data (`.json`)

File: `[Product/Module Name] — Risk Data.json`

Schema:

```json
{
  "product_name": "string",
  "version": "1.0",
  "date": "YYYY-MM-DD",
  "unified_register": [
    {
      "issue_id": "I-001",
      "description": "string",
      "features": ["OD-001"],
      "stories": ["US-003"],
      "source_lenses": ["FMEA", "Dependency"],
      "priority": "P1 | P2 | P3 | P4",
      "rpn": 320,
      "disposition": "Must fix | Should fix | Monitor | Accept",
      "prd_handling": "string",
      "related_issues": ["I-005"]
    }
  ],
  "dependency_map": [
    {
      "dep_id": "D-001",
      "feature_or_story": "OD-001",
      "depends_on": "GL Module API",
      "dependency_type": "Cross-module | Feature-to-feature | External system | Data",
      "cascade_risk": "High | Medium | Low",
      "failure_impact": "string",
      "silent_failure": true,
      "cross_module": true
    }
  ],
  "fmea_register": [
    {
      "fm_id": "FM-001",
      "feature": "OD-001",
      "failure_mode": "string",
      "category": "Input | Processing | Output | Integration | Concurrency | Scale | Data Integrity | Regulatory | Temporal | Permission",
      "user_effect": "string",
      "business_effect": "string",
      "severity": 9,
      "occurrence": 6,
      "detection": 8,
      "rpn": 432,
      "priority": "P1",
      "recommended_control": "string",
      "control_type": "Prevention | Detection | Mitigation | Recovery"
    }
  ],
  "causal_loops": [
    {
      "loop_id": "R1",
      "name": "string",
      "type": "Reinforcing | Balancing",
      "features_involved": ["OD-001", "OD-003"],
      "causal_chain": "string",
      "time_delay": "string",
      "severity": "High | Medium | Low",
      "risk_narrative": "string",
      "recommended_intervention": "string"
    }
  ],
  "cross_module_matrix": [
    {
      "feature": "OD-001",
      "modules": {
        "this_module": "W",
        "gl": "T",
        "ap_ar": "R",
        "inventory": "—",
        "tax": "W",
        "reporting": "R",
        "external": "—"
      }
    }
  ],
  "prd_action_items": [
    {
      "issue_id": "I-001",
      "feature": "OD-001",
      "description": "string",
      "disposition": "Must fix | Should fix",
      "prd_requirement_text": "string",
      "acceptance_criterion_text": "string",
      "estimated_effort": "S | M | L",
      "sprint_recommendation": "string"
    }
  ],
  "monitoring_checklist": [
    {
      "issue_id": "I-007",
      "feature": "OD-001",
      "what_to_monitor": "string",
      "metric_log_alert": "Metric | Log | Alert",
      "threshold_or_trigger": "string",
      "dashboard_audience": "string",
      "review_frequency": "string"
    }
  ]
}
```

Save both to `./outputs/`.

---

## Quality Guard Rails

1. **"So what?" test**: Every issue has clear business consequence. "This could fail" not analysis. "Fails silently → AP double-pays IDR 50M invoices, discovered at month-end" is.
2. **"How would you know?" test**: For every FM, how does anyone discover it? "They wouldn't until [much later]" → Detection 8-10, almost certainly P1.
3. **"Cross-module sniff"**: For every feature writing data, trace one step beyond current module.
4. **"Year two" test**: Per causal loop, what after 12 months at full adoption?
5. **"New PM" test**: Would they understand every risk? Rewrite if jargon-heavy.
6. **"Prevention beats detection"**: For P1, prefer prevention. Better to stop double-payment than detect after money left.

---

## Domain-Specific Patterns

### From Phase 0

- **Regulatory cascade patterns**: compliance requirements, cascade when violated, immutable retention, deadlines
- **Data integrity patterns**: balances/counters/aggregates that must stay consistent, reconciliation, precision rules
- **Process sequence patterns**: mandatory sequences, what happens when skipped/retried/reversed, partial completion states

Use Phase 0 terminology — not generic.

### Universal B2B SaaS

- **Multi-tenancy isolation**: every feature reading/writing data must guarantee tenant isolation — failure always P1
- **Audit trail completeness**: every feature modifying business data creates immutable audit log
- **Idempotency**: every feature creating transactions/records idempotent — calling twice ≠ duplicates
- **Eventual consistency risks**: async processing creates inconsistent windows
- **Batch vs real-time conflict**: shared resources contention, locking, priority

---

## Tone & Style

- **Concrete, consequential** — every issue has specific business consequence
- **Honest about severity** — don't soften risks
- **Actionable** — every issue has recommended control or disposition
- **Traceable** — every issue references specific Feature/Story IDs
- **Domain-grounded** — use ERP/financial terminology accurately

---

## Critical Rules

1. **Always read input files first.**
2. **Run all three lenses.** Skipping = miss defect class. Mandatory.
3. **Cross-module analysis mandatory.** Financial software always has cross-module impact.
4. **Every P1 has recommended control.**
5. **Silent failures always P1.** Detection ≥8 + Severity ≥7 → P1 regardless of Occurrence.
6. **Every RPN justified.**
7. **Unified register deduplicated.**
8. **Search web for domain failure patterns.**
9. **Apply Phase 0 domain context.**
10. **Don't modify input feature definitions/stories.** Skill analyzes; PM decides.
