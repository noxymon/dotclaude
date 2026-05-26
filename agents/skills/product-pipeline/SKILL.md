---
name: product-pipeline
description: Guides user through end-to-end AI-Infused PM discovery pipeline — business process mapping to finalized PRD. Shows pipeline order, what each skill produce (`.md` + `.json` artifacts), what review at each gate, where enter if existing artifacts. Use when user ask 'where do I start', 'what's the product process', 'show me the pipeline', 'how do these skills work together', 'product discovery pipeline', or 'what skill should I use'. Also use when user start new product or feature and need orientation.
---

# Product Discovery Pipeline

End-to-end pipeline: business process understanding → shippable PRD. All artifacts AI-friendly: `.md` (narrative) + `.json` (structured). Each step produce artifacts feed next. Each gate need PM judgment — no skip gates.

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

No always start Step 1. Enter at right point:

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

**Gate 1 → 2**: Journey map accurate for target process. Stakeholders and pain points match real user experience.

**Gate 2 → 3**: Outcomes prioritized correct. Decided which Must-Win and Should-Win outcomes address this product version.

**Gate 3 → 4**: MVP scope locked. Know which features MVP-Critical vs deferred. Feature IDs assigned.

**Gate 4 → 5**: Story map validated. Know which stories write full, which defer.

**Gate 5 → 6**: P1 risks addressed (added as requirements) or explicitly accepted. No P1 silently ignored.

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

When invoked, ask user:

1. "Which process or product are you working on?"
2. "Where are you in the pipeline? Do you have any existing artifacts?"
3. "What's your goal — full pipeline from scratch, or picking up mid-way?"

Then recommend correct starting step and invoke appropriate skill.

If starting scratch: invoke `customer-journey` now.
If mid-pipeline: tell user exact which skill invoke next and what input it need.