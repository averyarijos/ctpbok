---
title: "Table 10.5.5 — Architectural and design thinking (5.5)"
type: "quick-reference"
version: "1.4"
parent: "[[Tools and Techniques/10.5 Analysis of possibility/10.5 Analysis of possibility]]"
tags: [ctpbok, ctpbok/quick-reference]
source: "CTPBOK Reference Edition v1.4"
date: 2026-12-25
---

[[00 Start Here|CTPBOK]] › [[Tools and Techniques/10.0 Tools and techniques for thinking and analysis]] › [[Tools and Techniques/10.5 Analysis of possibility/10.5 Analysis of possibility]] › [[Guide/01 Contents]]

# Table 10.5.5 — Architectural and design thinking (5.5)

[[Domains/5.0 Analysis of possibility/5.5.1 Design the handoff]] ^op-5-5-1

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The sending and receiving roles at each boundary, what passes between them, and the records, funds, or authority that must accompany the transfer for the receiver to act. |
| **Tool or technique** | Interface specification: define trigger, content, authority, acknowledgment, deadline, and fallback; choose it wherever work crosses an organizational boundary. |
| **Process** | At each boundary specify what passes, who verifies it, who can reject it, and who absorbs error. Check that the receiver gets the records and authority needed to maintain, repair, or contest what was handed over. |
| **Output** | A handoff agreement with accountable roles, verification, and error absorption assigned; see the full entry at 5.5.1 for quality tests. |

%% ctpbok-source-table %%

[[Domains/5.0 Analysis of possibility/5.5.2 Walk through an exception]] ^op-5-5-2

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The design as specified, a credible disruption (disputed defect, missed transfer, refusal, insolvency), and the parties' actual authority and funds at each step of recovery. |
| **Tool or technique** | Tabletop exercise: walk participants through the disruption in sequence; choose it to expose gaps that component-by-component review cannot see. |
| **Process** | Follow the exception from discovery to repair. At each step ask who can authorize urgent action, advance funds, and seek reimbursement. Continue until recovery or a dead end; an unresolved exception marks a design defect. |
| **Output** | An exception path with recovery assigned, or an exposed design defect to repair; see the full entry at 5.5.2 for quality tests. |

%% ctpbok-source-table %%

---

← [[Tools and Techniques/10.5 Analysis of possibility/Table 10.5.4 — Functional equivalence and substitution (5.4)|Previous: Table 10.5.4 — Functional equivalence and substitution (5.4)]] · [[00 Start Here|CTPBOK home]] · [[Tools and Techniques/10.5 Analysis of possibility/Table 10.5.6 — Modal differentiation and possibility frontier (5.6)|Next: Table 10.5.6 — Modal differentiation and possibility frontier (5.6)]] →
