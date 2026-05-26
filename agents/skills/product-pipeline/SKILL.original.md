---
name: product-pipeline
description: Guides the user through the end-to-end AI-Infused PM discovery pipeline — from business process mapping to a finalized PRD. Shows pipeline order, what each skill produces (`.md` + `.json` artifacts), what to review at each gate, and where to enter if you have existing artifacts. Use when user asks 'where do I start', 'what's the product process', 'show me the pipeline', 'how do these skills work together', 'product discovery pipeline', or 'what skill should I use'. Also use when user is starting a new product or feature and needs orientation.
---

# Product Discovery Pipeline

End-to-end pipeline from business process understanding to a shippable PRD. All artifacts are AI-friendly: `.md` (narrative) + `.json` (structured data). Each step produces artifacts that feed the next. Each gate requires PM judgment before proceeding — do not skip gates.

---

## The Pipeline

```
STEP 1  customer-journey
        Map the business process
        Output: Journey Map (.md + .json)
        Gate: Are stages, pain points, and stakeholders accurate?
           ↓
STEP 2  odi-opportunity-scoring
        Quantify which problems matter most
        Input: Journey Map (.md or .json)
        Output: ODI Report (.md) + ODI Data (.json)
        Gate: Which outcomes to prioritize? Accept/adjust scores?
           ↓
STEP 3  outcome-to-features
        Generate the feature set
        Input: ODI Report (.md) or ODI Data (.json)
        Output: Feature Definition Report (.md) + Feature Backlog (.json)
        Gate: Confirm MVP scope — what's in, what's deferred?
           ↓
STEP 4  user-stories-skills
        Write sprint-ready stories
        Input: Feature Definition Report (.md) or Feature Backlog (.json)
        Output: User Stories (.md) + Story Backlog (.json)
        Gate: Review story map before full stories are written
           ↓
STEP 5  tuning-skills
        Find risks before they reach production
        Input: Feature Definition Report + User Stories (.md / .json)
        Output: Pre-Mortem Report (.md) + Risk Data (.json)
        Gate: Which P1 issues must be fixed? Which to accept?
           ↓
STEP 6  prd-skill
        Synthesize everything into the PRD
        Input: All outputs from Steps 1–5
        Output: PRD (.md)
        Gate: Final review before engineering handoff
```

---

## Starting Mid-Pipeline

You don't always start at Step 1. Enter at the right point:

| If you have... | Start at |
|---------------|----------|
| Nothing yet | Step 1 |
| A defined process but no scores | Step 2 |
| Prioritized problems/outcomes | Step 3 |
| A feature list or backlog | Step 4 |
| Features + stories, need risk check | Step 5 |
| All discovery done, need PRD | Step 6 |

---

## What Each Gate Requires

**Gate 1 → 2**: Journey map accurate for target process. Stakeholders and pain points reflect real user experience.

**Gate 2 → 3**: Outcomes correctly prioritized. Decided which Must-Win and Should-Win outcomes to address in this product version.

**Gate 3 → 4**: MVP scope locked. Know which features are MVP-Critical vs deferred. Feature IDs assigned.

**Gate 4 → 5**: Story map validated. Know which stories to write in full and which to defer.

**Gate 5 → 6**: P1 risks either addressed (added as requirements) or explicitly accepted. No P1 silently ignored.

**Gate 6 → Engineering**: PRD reviewed and approved. Open Questions have owners and target dates.

---

## Artifacts Reference

All artifacts saved to `./outputs/`.

| Artifact | Format | Produced by | Consumed by |
|----------|--------|------------|-------------|
| Journey Map | `.md` + `.json` | customer-journey | odi-opportunity-scoring |
| ODI Report | `.md` | odi-opportunity-scoring | outcome-to-features, prd-skill |
| ODI Data | `.json` | odi-opportunity-scoring | outcome-to-features, prd-skill |
| Feature Definition Report | `.md` | outcome-to-features | user-stories-skills, tuning-skills, prd-skill |
| Feature Backlog | `.json` | outcome-to-features | user-stories-skills, tuning-skills, prd-skill |
| User Stories | `.md` | user-stories-skills | tuning-skills, prd-skill |
| Story Backlog | `.json` | user-stories-skills | tuning-skills, prd-skill |
| Pre-Mortem Report | `.md` | tuning-skills | prd-skill |
| Risk Data | `.json` | tuning-skills | prd-skill |
| PRD | `.md` | prd-skill | Engineering handoff |

---

## How to Use This Skill

When invoked, ask the user:

1. "Which process or product are you working on?"
2. "Where are you in the pipeline? Do you have any existing artifacts?"
3. "What's your goal — full pipeline from scratch, or picking up mid-way?"

Then recommend the correct starting step and invoke the appropriate skill.

If starting from scratch: invoke `customer-journey` now.
If mid-pipeline: tell the user exactly which skill to invoke next and what input it needs.
