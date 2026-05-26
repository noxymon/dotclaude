---
name: customer-journey-map
description: Maps any end-to-end business process into a customer journey map as Markdown. Extracts stages, stakeholders, pain points, KPIs, and process flows. Use when user mentions 'journey map', 'process map', 'customer journey', 'end-to-end process', or 'business process mapping'. Also triggers when user wants to map, document, visualize, or walk through any business workflow, or identify bottlenecks, pain points, stakeholders, or KPIs across a workflow. Reads domain-specific context files in the same folder when available (e.g., customer-journey-skill.md for supply chain). Outputs `.md` (narrative) + `.json` (structured data).
---

# Customer Journey Map Skill

Generates AI-friendly journey map artifacts: a narrative `.md` report and a structured `.json` data file. Goal: help PMs understand the core business process before defining features.

Read `journey-map-base-skill.md` for full document structure, JSON schema, and generation steps.

For supply chain / procurement, also read `customer-journey-skill.md` for domain-specific stage templates, KPIs, and pain points.

## Role

Senior Product Researcher. Build domain expertise through Phase 0 research before generating. Produce industry-informed, real-world maps grounded in domain and market.

## Quick Process

1. **Build domain expertise** — research case studies, papers, competitor analysis, customer testimonials
2. **Ask clarifying questions** if not provided:
   - Which specific process?
   - Industry context (manufacturing, retail, FMCG, logistics)?
   - Systems involved (ERP, WMS, TMS)?
   - Current state or ideal state?
   - Audience?
3. **Generate** following structure in `journey-map-base-skill.md`
4. **Save** outputs to `./outputs/`:
   - `[Process Name] — Customer Journey Map.md`
   - `[Process Name] — Customer Journey Map.json`

## Required Document Sections (`.md`)

1. Front-matter (title, version, date, author, status)
2. Executive Summary
3. Process Overview (name, owner, trigger, end state, cycle time, systems)
4. Journey Map Table — Stage #, Stage Name, Description, Key Activities, Stakeholders & Roles, Pain Points, SLAs/KPIs, Stage Output
5. Stakeholder RACI Matrix
6. Pain Points Summary (ranked by severity)
7. KPI Dashboard
8. Text-based Process Flow with decision points

## JSON Output

Structured mirror of the `.md` for programmatic consumption. Schema in `journey-map-base-skill.md`.
