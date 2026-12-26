---
title: "Table 10.5.4 — Functional equivalence and substitution (5.4)"
type: "quick-reference"
version: "1.4"
parent: "[[Tools and Techniques/10.5 Analysis of possibility/10.5 Analysis of possibility]]"
tags: [ctpbok, ctpbok/quick-reference]
source: "CTPBOK Reference Edition v1.4"
date: 2026-12-25
---

[[00 Start Here|CTPBOK]] › [[Tools and Techniques/10.0 Tools and techniques for thinking and analysis]] › [[Tools and Techniques/10.5 Analysis of possibility/10.5 Analysis of possibility]] › [[Guide/01 Contents]]

# Table 10.5.4 — Functional equivalence and substitution (5.4)

[[Domains/5.0 Analysis of possibility/5.4.1 Specify the performance requirement]] ^op-5-4-1

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The required function, its users, operating conditions, duration, and acceptable failure; separate what the arrangement must do from the familiar means currently doing it. |
| **Tool or technique** | Performance specification: define acceptable timing, reliability, quality, and access through a concrete case; choose it before comparing any substitutes. |
| **Process** | State the operation, users, conditions, and failure tolerance. Test the specification against routine, urgent, and excluded-user cases. Remove requirements that merely describe the incumbent mechanism rather than the function it performs. |
| **Output** | Criteria for judging substitutes, stated independently of the current mechanism and tested against exceptional cases; see the full entry at 5.4.1 for quality tests. |

%% ctpbok-source-table %%

[[Domains/5.0 Analysis of possibility/5.4.2 Identify residual differences]] ^op-5-4-2

| **Element** | **Guidance** |
| --- | --- |
| **Input** | Candidate substitutes, the performance criteria from 5.4.1, and an inventory of secondary functions the original arrangement supplied incidentally, with who currently performs them. |
| **Tool or technique** | Equivalence test: run each candidate through routine and exceptional cases; choose it whenever equivalence is claimed on the strength of one shared output. |
| **Process** | Run each option through routine and exceptional cases. Compare residual burdens, control, rights, risks, and failure recovery. Decide which secondary functions must survive substitution and name who will perform them under each candidate. |
| **Output** | The extent of equivalence on each dimension, with differences requiring judgment made explicit; see the full entry at 5.4.2 for quality tests. |

%% ctpbok-source-table %%

---

← [[Tools and Techniques/10.5 Analysis of possibility/Table 10.5.3 — Parametric and configurational thinking (5.3)|Previous: Table 10.5.3 — Parametric and configurational thinking (5.3)]] · [[00 Start Here|CTPBOK home]] · [[Tools and Techniques/10.5 Analysis of possibility/Table 10.5.5 — Architectural and design thinking (5.5)|Next: Table 10.5.5 — Architectural and design thinking (5.5)]] →
