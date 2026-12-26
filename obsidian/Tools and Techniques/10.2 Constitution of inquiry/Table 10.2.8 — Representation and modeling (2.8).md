---
title: "Table 10.2.8 — Representation and modeling (2.8)"
type: "quick-reference"
version: "1.4"
parent: "[[Tools and Techniques/10.2 Constitution of inquiry/10.2 Constitution of inquiry]]"
tags: [ctpbok, ctpbok/quick-reference]
source: "CTPBOK Reference Edition v1.4"
date: 2026-12-25
---

[[00 Start Here|CTPBOK]] › [[Tools and Techniques/10.0 Tools and techniques for thinking and analysis]] › [[Tools and Techniques/10.2 Constitution of inquiry/10.2 Constitution of inquiry]] › [[Guide/01 Contents]]

# Table 10.2.8 — Representation and modeling (2.8)

[[Domains/2.0 Constitution of inquiry/2.8.1 Choose the form]] ^op-2-8-1

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The inference someone will actually act on, candidate representations — narrative, sequence, network, queue or simulation — and whose experience each form captures. |
| **Tool or technique** | Model selection matrix: compare what each form expresses and suppresses; prefer the simplest form that can carry the intended inference. |
| **Process** | Specify what the chosen form cannot express and whose experience disappears from it. Match form to inference: sequence for handoffs, network for dependencies, quantitative model for delays under stated assumptions. |
| **Output** | A chosen representation with its intended use, its known exclusions, and the inferences it is prohibited from supporting however plausible they look. |

%% ctpbok-source-table %%

[[Domains/2.0 Constitution of inquiry/2.8.2 Verify the construction]] ^op-2-8-2

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The built model or representation, its written specification, units and boundary rules, and at least one case that can be traced by hand. |
| **Tool or technique** | Hand calculation and extreme-case test: trace one case by hand, then test zero inputs, capacity limits, and simultaneous demands; inspect units before trusting any average. |
| **Process** | Trace one case manually from input to output and compare with the model's result. Check extreme and simultaneous cases against the specification, since averages can hide violations of the model's own assumptions. |
| **Output** | Verified behavior for the tested cases, a defect list distinguishing construction errors from specification ambiguities, and the cases still untested. |

%% ctpbok-source-table %%

[[Domains/2.0 Constitution of inquiry/2.8.3 Validate and stress the inference]] ^op-2-8-3

| **Element** | **Guidance** |
| --- | --- |
| **Input** | The verified model, observations withheld from its construction, the plausible range of each assumption, and the decision the output will inform. |
| **Tool or technique** | Holdout and sensitivity tests: vary inputs separately and jointly, then change a structural assumption; inspect errors by group, not only in total. |
| **Process** | Compare behavior with withheld evidence. Vary parameters and then model structure, reporting where the decision reverses. Distinguish uncertainty about a parameter's value from uncertainty about the model form itself, and record both separately in the report. |
| **Output** | The range of credible use, the conditions under which the decision reverses, error patterns by group, and the conditions that remain untested. |

%% ctpbok-source-table %%

---

← [[Tools and Techniques/10.2 Constitution of inquiry/Table 10.2.7 — Construction and transfer of abstractions (2.7)|Previous: Table 10.2.7 — Construction and transfer of abstractions (2.7)]] · [[00 Start Here|CTPBOK home]] · [[Tools and Techniques/10.3 Analysis of actuality/10.3 Analysis of actuality|Next: 10.3 Analysis of actuality]] →
