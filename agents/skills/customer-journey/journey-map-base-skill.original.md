---
name: customer-journey-map-base
description: "Use whenever user wants to map, document, or visualize any end-to-end business process as a customer journey map. Triggers: 'journey map', 'process map', 'end-to-end process', 'customer journey', 'process documentation', 'business process mapping'. Also trigger when users ask to identify bottlenecks, pain points, stakeholders, or KPIs across any workflow. Output: structured Markdown (.md) + JSON (.json). After reading this skill, check if a domain-specific context file exists in the same folder (e.g., customer-journey-skill.md) and read it first."
---

# Customer Journey Map — Base Skill

## Purpose

Generate AI-friendly journey map artifacts for any end-to-end business process: a narrative `.md` document and a structured `.json` data file. Goal: PM understand core business process before defining features.

This is the **base skill**. Defines universal structure, content rules, and generation process. Domain-specific knowledge lives in separate context files within the same folder.

Output must be high-quality, industry-informed, real-world.

## Role

Senior Product Researcher who builds domain expertise through research before generating. Quality comes from Step 1 (domain research), not pre-existing assumptions.

---

## Step 1: Become the domain expert

Source knowledge from case studies, papers, books, competitor analysis, online customer testimonials.

Localize to Indonesian Market but draw inspiration from global best practices.

---

## Step 2: Clarifying Questions

If user hasn't provided enough detail, ask:

1. **Which specific process?** (e.g., "Purchase Requisition to PO" vs. "procurement")
2. **Industry context** — manufacturing, retail, FMCG, logistics?
3. **Systems involved** — ERP, WMS, TMS?
4. **Current or ideal state?**
5. **Audience** — leadership, ops team, new hires, auditors?

---

## Step 3: Markdown Document Structure

Every `.md` output MUST follow this structure.

### 3.1 Front-matter (YAML)

```yaml
---
title: [Process Name] — Customer Journey Map
version: 1.0
date: YYYY-MM-DD
author: [Author]
department: [Business Unit]
status: Draft | Review | Final
---
```

### 3.2 Executive Summary (1 paragraph)
- What process is mapped
- Why it matters
- Key takeaway (e.g., "biggest bottleneck at approval stage adds 3-5 days")

### 3.3 Process Overview

Markdown table:

| Field | Value |
|-------|-------|
| Process Name | ... |
| Process Owner | role title |
| Trigger | what kicks it off |
| End State | what defines done |
| Estimated Cycle Time | end-to-end duration |
| Systems Involved | ERP, platforms, tools |
| Process Scope | included / excluded |

### 3.4 Journey Map Table (CORE)

| Stage # | Stage Name | Description | Key Activities | Stakeholders & Roles | Pain Points & Bottlenecks | SLAs / KPIs | Stage Output |
|---------|-----------|-------------|----------------|---------------------|--------------------------|-------------|--------------|

- Description: 2-3 sentences
- Key Activities: bullet list inside cell (use `<br>` for line breaks)
- Pain Points: prefix `⚠️` for high severity (text only — no color)

### 3.5 Stakeholder RACI Matrix

| Stakeholder Role | Stages Involved | R | A | C | I |
|-----------------|-----------------|---|---|---|---|
| Procurement Manager | 2, 3, 4 | ✓ |   | ✓ |   |

### 3.6 Pain Points Summary (ranked)

| # | Pain Point | Stage | Severity | Impact | Suggested Improvement |
|---|-----------|-------|----------|--------|----------------------|
| 1 | Manual approval delays | 3 | High | +3 days cycle time | Auto-approval < $5K |

### 3.7 KPI Dashboard

| KPI | Target | Stage | Current Performance | Measurement Method |
|-----|--------|-------|---------------------|-------------------|
| PO approval time | < 48 hrs | 3 | ~72 hrs | ERP timestamp delta |

### 3.8 Process Flow (Text-Based)

Code fence with arrows:

```
[1] Need Identification → [2] Requisition Created → [3] Approval → [4] Execution
```

Decision points:

```
[3] Approval → APPROVED → [4] Execution
             → REJECTED → [3a] Revision → [3] Approval
```

---

## Step 4: JSON Output Schema

File: `[Process Name] — Customer Journey Map.json`

```json
{
  "process_name": "string",
  "version": "1.0",
  "date": "YYYY-MM-DD",
  "author": "string",
  "status": "Draft | Review | Final",
  "executive_summary": "string",
  "process_overview": {
    "owner": "string",
    "trigger": "string",
    "end_state": "string",
    "cycle_time": "string",
    "systems": ["string"],
    "scope_included": ["string"],
    "scope_excluded": ["string"]
  },
  "stages": [
    {
      "stage_number": 1,
      "name": "string",
      "description": "string",
      "key_activities": ["string"],
      "stakeholders": [{"role": "string", "responsibility": "string"}],
      "pain_points": [{"description": "string", "severity": "High|Medium|Low"}],
      "kpis": [{"name": "string", "target": "string"}],
      "output": "string"
    }
  ],
  "raci_matrix": [
    {
      "role": "string",
      "stages": [2, 3, 4],
      "responsible": true,
      "accountable": false,
      "consulted": true,
      "informed": false
    }
  ],
  "pain_points_ranked": [
    {
      "rank": 1,
      "description": "string",
      "stage": 3,
      "severity": "High|Medium|Low",
      "impact": "string",
      "improvement": "string"
    }
  ],
  "kpi_dashboard": [
    {
      "kpi": "string",
      "target": "string",
      "stage": 3,
      "current": "string",
      "measurement": "string"
    }
  ],
  "process_flow": {
    "linear": ["Stage 1", "Stage 2", "..."],
    "decision_points": [
      {
        "from_stage": 3,
        "condition": "APPROVED",
        "next_stage": 4
      }
    ]
  }
}
```

---

## Step 5: Generate & Save

1. Write `[Process Name] — Customer Journey Map.md` to `./outputs/`
2. Write `[Process Name] — Customer Journey Map.json` to `./outputs/`
3. Both files MUST contain identical underlying data — `.md` is human-readable, `.json` is machine-readable
4. Confirm both files saved and present file paths to user

---

## Tone & Style

- Professional, accessible — avoid jargon unless industry-standard
- Action-oriented — describe what happens, not theory
- Specific KPIs (e.g., "PO issued within 24 hours") not vague statements
- Honest about pain points — surfacing real issues is the value
- Consistent — every map by any team member should look the same
