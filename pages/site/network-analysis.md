---
title: "Network Analysis"
keywords: CTPBOK, network analysis, Section 12, constitutive reconfiguration
sidebar: mydoc_sidebar
permalink: network-analysis.html
folder: site
---

# Network Analysis

**In plain terms:** 73 schools of thought were given their say on what is wrong with Critical Technical Pluralism, and Section 12 answers every one of those criticisms. This diagram shows the whole exchange — who raised which problem, what fix was proposed, and whether the recommendation is to keep the current approach, change it, or replace it. Pick any tradition to follow its criticism from start to finish. Nothing has been changed behind the scenes: every proposal is on record, waiting for the author's decision. Schools of thought and §§1–10 components are hidden by default so the structure stays readable; tick "Show schools & components" for the complete graph.

This page is an analytical instrument for [Section 12, Constitutive Reconfiguration and Meta-Methodological Adjudication](12-0-constitutive-reconfiguration-and-meta-methodological-adjudication.html), not a decorative graph. It renders the traceability structure of the whole reflexive loop: the 73 intellectual traditions of [Section 11](11-0-comparative-analysis-of-intellectual-traditions.html), their fields and schools of thought, the constitutive parameters they criticize in [§12.6](12-6-constitutive-parameter-analysis.html), the register entries their criticisms originate in [§12.11](12-11-constitutive-revision-register-and-architectural-traceability.html), the alternative architectures those entries propose in [§12.7](12-7-alternative-methodological-architectures.html), and the §§1–10 components each adjudication implicates.

Every node links into the corpus. Selecting a tradition highlights its full path — criticism → parameter → register entry → alternative architecture — so a reader can trace how an external criticism reaches CTP's constitution, and where it stops. The insights panel below the diagram is computed from the same generated data, not asserted: most-targeted parameters are the convergence hubs analyzed in [§12.5](12-5-cross-traditional-convergence-and-contradiction.html), and the disposition distribution matches the counts stated in [§12.4](12-4-adjudication-of-criticisms-from-intellectual-traditions.html) and §12.11.

The data is generated reproducibly from the corpus by `tools/build_network_data.py` into `assets/data/network.json`; it is not hand-maintained. Sections 11–13 are published in the web edition (December 30, 2026) and await a versioned deposit; the Zenodo Version 3.0 deposit remains the authoritative deposited edition: every register entry shown here is still proposed, none is author-approved or implemented, and outcomes may be retention, revision, or supersession.

<div id="network-workspace" data-network data-mode="full" data-src="assets/data/network.json?v=3.1.13"></div>
<script src="assets/js/network.js?v=3.1.17" defer></script>

## How to read this network

- **Convergence hubs** are parameters targeted by many independent traditions. A hub is not proof of deficiency — traditions may share premises — but it marks where §12.5's convergence analysis concentrates and where a single architectural decision would answer many criticisms at once.
- **Disposition filters** isolate, for example, every adjudication whose outcome is deferral (supersession for a purpose) or restructuring, against the dominant extend/investigate-further pattern.
- **Untargeted parameters**, if any appear in the insights panel, would be untested commitments: parts of CTP's constitution no tradition in Section 11 put in question. Their absence is itself a finding about coverage, not about correctness.
- **Register status** is uniform by design at this stage: proposed. The network therefore maps a decision queue for authorial review, ordered by dependency in §12.11, not a record of changes already made.

Keyboard access: the search box selects any node by name; on the canvas, `[` and `]` cycle nodes, Enter opens the selected node's page, and Escape clears the selection. The node list under the diagram provides the same nodes and links in list form.
