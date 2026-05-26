---
name: supply-chain-journey-map
description: "Use whenever user wants to map, document, or visualize an end-to-end supply chain or procurement business process as a customer journey map. Triggers: 'journey map', 'process map', 'end-to-end process', 'customer journey', 'procurement process', 'sourcing flow', 'supply chain process', 'process documentation', 'business process mapping'. Also trigger when users ask to identify bottlenecks, pain points, stakeholders, or KPIs across a procurement/sourcing workflow. Output: structured Markdown (.md) + JSON (.json)."
---

# Supply Chain Customer Journey Mapping Skill

## Purpose

Domain-specific context for `journey-map-base-skill.md`. Use this when the process is in supply chain / procurement / sourcing.

## Scope

Covers procurement & sourcing processes:

- Purchase Requisition to PO
- Supplier Selection & Onboarding
- RFQ / RFP / Tender Management
- Contract Management
- Goods Receipt & Invoice Processing
- Supplier Performance Management
- Strategic Sourcing
- Catalog / Spot Buying

For other supply chain processes, adapt the same framework.

---

## Domain-Specific Stage Templates

Common stage names by process:

**Purchase Requisition to PO**: Need Identification → Requisition Created → Approval → RFQ Issued → Supplier Selection → PO Issued → PO Acknowledged

**Supplier Onboarding**: Supplier Discovery → Qualification → Compliance Check → Contract Negotiation → System Setup → Activation

**RFQ Management**: Specification Drafted → RFQ Published → Bids Received → Bid Evaluation → Award Decision → Contract Issued

**Goods Receipt & Invoice**: Goods Received → GR Posted → Invoice Received → Three-way Match → Invoice Approved → Payment Released

---

## Domain-Specific Stakeholders

Common roles:

- Procurement Manager
- Procurement Officer / Buyer
- Requestor (department user)
- Department Head / Approver
- Finance Manager
- AP Clerk
- Warehouse / Receiving Officer
- Quality Controller
- Supplier
- Auditor

---

## Domain-Specific KPIs

| KPI | Typical Target |
|-----|---------------|
| Purchase Requisition cycle time | < 5 days |
| PO approval time | < 48 hrs |
| Supplier response rate | > 80% |
| On-time delivery rate | > 95% |
| Invoice match rate (3-way) | > 90% |
| Days Payable Outstanding (DPO) | 30-60 days |
| Procurement savings | 5-15% of spend |
| Maverick spend | < 10% |
| Supplier defect rate | < 2% |

---

## Domain-Specific Pain Points

Common pain points to surface:

- Manual approval delays / approval routing errors
- Maverick / off-contract spending
- Supplier data quality issues (duplicates, outdated)
- Three-way match discrepancies (price, quantity, delivery)
- Lack of spend visibility / budget tracking
- Manual data entry between ERP / supplier portals
- Long lead times for supplier onboarding
- Compliance gaps (tax, regulatory documents)
- Currency / exchange rate handling
- Partial / split deliveries reconciliation

---

## Domain-Specific Systems

Reference these in "Systems Involved":

- **ERP**: SAP, Oracle, Microsoft Dynamics, NetSuite, Mekari Jurnal
- **Procurement**: Coupa, Ariba, Jaggaer, Ivalua
- **Supplier Portal**: SAP Ariba Network, Coupa Supplier Network
- **Contract Mgmt**: DocuSign CLM, Icertis, Agiloft
- **Spend Analytics**: Coupa Analytics, Tableau, PowerBI
- **eInvoicing**: e-Faktur (ID), Peppol (EU)

---

## How To Use

1. Read this file when journey map is supply chain / procurement
2. Read `journey-map-base-skill.md` for universal structure
3. Apply domain templates above to ground content
4. Generate `.md` + `.json` per base skill spec
5. Save outputs to `./outputs/`

---

## Example Prompts

- "Map the Purchase Requisition to PO process"
- "Create a journey map for our supplier onboarding flow"
- "Document the end-to-end RFQ process with pain points and KPIs"
- "Map out the goods receipt and invoice matching process"
- "Show me the customer journey for our strategic sourcing cycle"
