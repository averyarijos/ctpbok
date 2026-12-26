# CTPBOK Reference Edition v1.4.1

**Dependency architecture and machine-readable reference supplement**

Avery Rijos  •  December 25, 2026  •  Based on Reference Edition v1.4

## Release scope and status

This supplement formalizes the reference architecture for lookup, traceability and interoperable use. It retains the eight domains, 64 components and 143 intellectual operations of v1.4. The original reference remains the authority for full prose, figures and pagination. The v1.4.1 machine-readable companion contains its text extraction across all 680 source pages, the structured operation records and an auditable graph of documented links. This is an editorial and technical extension rather than a change to the underlying meta-methodology.

The relation classifications are proposed editorial candidates, not author-approved prerequisites. Numbering establishes location, not sequence. Context, analytical purpose, consequences of error and unresolved uncertainty still govern the selection of operations (see v1.4 §§8.1, 8.8 and 8.X).

## Change register

| Priority | Release requirement | Implementation |
| --- | --- | --- |
| Critical | Formal operation and component dependency map | 215 identified nodes; 2,523 typed directed relations with source evidence, including hierarchy and component rollups. |
| High | Machine-readable CTPBOK edition | UTF-8 JSON corpus with complete source-page text extraction, structured hierarchy, standardized operation records and dependency graph; companion JSON Schema. |
| High | Standardized operation metadata | 143 records with common field names, source locators, four-field quick reference, procedural steps and incoming/outgoing graph edge IDs. |

## 1. Dependency architecture

A dependency relation, in this reference architecture, is a conditional analytical linkage: a question, distinction, input, output, unresolved limit or possible continuation associated with one numbered node becomes relevant to the selection or interpretation of another. This definition is methodological, not a claim about dependencies in the object being analyzed.

The representation is a directed, typed multigraph G = (V, E). V contains domain, component and operation nodes. E contains structural relations and evidence-backed candidate analytical linkages. Multiple relation types may connect the same ordered pair. A link from A to B means that A’s own text references B unless the type is contains or operation_rollup. It does not assert that A must precede B, that B must precede A, or that one is causally dependent on the other.

### 1.1 Relation types

| Relation type | Meaning | Count |
| --- | --- | --- |
| contains | Hierarchy: source is the parent of target. | 207 |
| handoff_candidate | Possible continuation, referral or reopening indicated by wording. | 383 |
| dependency_candidate | Reference in a dependency-relevant field; verify the input, condition or analytical contribution. | 866 |
| scope_boundary_reference | Target concerns a scope or question the source cannot settle. | 202 |
| handoff_or_scope_reference | A cited target in limits and handoffs without a sufficiently clear classification. | 113 |
| contextual_reference | Numbered cross-reference for navigation; no dependency is asserted. | 381 |
| operation_rollup | Component-level projection of a supporting operation-level edge. | 371 |

All edges have mandatory = false. The graph is non-prescriptive: cycles are permitted, transitive reachability does not establish a new dependency, and missing links do not establish independence. A relation is promoted from candidate to accepted analytical linkage only after checking the source passage, direction, trigger, information transferred and practical applicability. A new relation requires provenance and a review note.

### 1.2 Edge record and verification

Every edge carries an identifier, originating node, referenced node, controlled relation type, status, mandatory flag, source evidence and (for a rollup) the original supporting edge identifiers. Source evidence contains the originating section’s page and line span, metadata field and whitespace-normalized excerpt. The source page and line spans are locators into the included v1.4 corpus, not new v1.4.1 print page numbers.

Example: operation 1.1.1 Object and description explicitly directs a handoff to 2.2 for definition, to 3.5 for relational constitution and to 1.3 for reproduction (v1.4 pp. 31–33, Limits and handoffs). The graph makes these navigational paths visible. A particular inquiry may need just one of them or none.

### 1.3 How to use the map

- Start with the uncertainty that matters to the current judgment; identify a relevant component or operation.

- Inspect its inputs, output, closure conditions and limits. Follow only a linked operation that would resolve consequential uncertainty.

- Record the actual handoff: originating operation, unresolved question, receiving operation, output or evidence transferred, reason, and conditions for reopening.

- If the linked operation changes the question, boundaries or criterion, return to the affected earlier analysis. Preserve unresolved disagreements.

- Propose additions or corrections with source evidence; do not read disconnected nodes as unnecessary or absent links as proof of independence.

## 2. Standardized operation metadata

The operation is the machine-readable unit of use. Stable dotted identifiers reproduce the v1.4 hierarchy. Every record retains the exact source title, its domain and parent component, source locator, quick-reference table identifier, analytical definition and method fields. The schema standardizes representation, not the content or sequence of inquiry.

| Field group | Record fields | Function |
| --- | --- | --- |
| Identity and traceability | id; name; kind; domain_id; component_id; source; quick_reference_table | Locate the authoritative entry and its parent. |
| Orientation | in_practice; analytical_definition; purpose; key_distinctions; when_to_use | Identify the question, function and selection conditions. |
| Execution | inputs; procedure; procedure_steps; tools_and_techniques | State what is needed and how work is performed. |
| Assessment | outputs_and_quality_criteria; worked_example; failure_modes_and_corrections | Describe expected result and how to assess it. |
| Integration and closure | limits_and_handoffs; review_and_closure; completion_check | Identify limitations, reopening criteria and handoffs. |
| Quick reference | input; tool_or_technique; process; output | Provide the compact Section 10 operational view. |
| Graph traceability | incoming_edge_ids; outgoing_edge_ids | Find source-linked candidates and structural nodes. |

The completion_check field is nullable because only 118 of the 143 operations use that exact separate heading. All 143 retain review_and_closure. The machine-readable edition does not invent missing checks; it preserves the distinction between an absent separate heading and a missing method.

## 3. Machine-readable edition

The JSON companion provides source_pages (all 680 extracted page texts), domains, components, operations, orients each entry by source page and line span, and embeds dependency_graph and statistics. The schema uses JSON Schema 2020-12. CSV companions support filtering and lightweight retrieval; GraphML provides a portable directed multigraph for graph-analysis tools. Use the JSON record and the source page to resolve ambiguity before treating the result as authoritative.

| Artifact | Purpose |
| --- | --- |
| Reference Edition JSON | Complete textual corpus, hierarchy, metadata, graph and provenance. |
| Schema JSON | Field requirements, types, cardinalities, controlled identifiers and allowed relation types. |
| Dependency Map CSV | One row per typed relation; evidence excerpts and derivation IDs. |
| Dependency Map GraphML | Portable graph structure for visualization and analysis. |
| Operation Metadata CSV | One row per operation with canonical quick-reference metadata. |

### 3.1 Validation and limitations

The release verifies the inventory of 8 domains, 64 components, 143 operations, 215 graph nodes and 680 source pages; all required prose metadata and Section 10 quick-reference fields are present. Schema fields and domain/component/operation hierarchy, endpoint references, reciprocal edge indexes, rollup evidence, procedure sequences and CSV row counts are checked. Candidate relation meanings remain subject to substantive review. Text extraction does not reproduce figures, Word styles, hyperlinks, original table geometry or all visual emphasis; consult the v1.4 Word/PDF for those features.

## 4. Component-level dependency index

This compact index lists component-level neighbors reached by direct source-linked references or operation rollups. It excludes self-links and hierarchical containment. It is a condensed navigational view, not an execution order. The electronic dependency map retains the relation type and source evidence needed to assess each candidate. Within-component operation relations and domain-level references remain in the full graph.

### 1.0 Foundations

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 1.1 Ontological orientation | 1.1.1, 1.1.2 | 1.2, 1.3, 1.7, 2.2, 3.5, 6.2, 6.8, 6.10 |
| 1.2 Epistemic fallibilism and realism | 1.2.1, 1.2.2 | 1.1, 1.7, 1.8, 6.1, 6.2, 6.8, 7.5, 8.5 |
| 1.3 Material grounding | 1.3.1, 1.3.2 | 1.2, 1.4, 1.5, 3.4, 3.10, 5.6, 6.10, 7.5 |
| 1.4 Pluralism and non-monism | 1.4.1, 1.4.2 | 1.2, 1.3, 1.5, 6.8, 6.10, 8.1, 8.2, 8.3, 8.4 |
| 1.5 Normative transparency | 1.5.1, 1.5.2 | 1.4, 1.6, 1.7, 4.5, 6.3, 6.10 |
| 1.6 Technical rationality and intellectual autonomy | 1.6.1, 1.6.2 | 1.5, 1.7, 3.2, 3.3, 4.5, 4.7, 5.4, 7.2, 7.5, 8.5 |
| 1.7 Epistemic warrant | 1.7.1, 1.7.2, 1.7.3 | 1.8, 2.5, 6.1, 6.8, 6.9 |
| 1.8 The knowing subject | 1.8.1, 1.8.2, 1.8.3 | 1.6, 1.7, 2.5, 5.4, 8.6 |

### 2.0 Constitution of inquiry

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 2.1 Problematization | 2.1.1, 2.1.2 | 2.2, 2.3, 4.1, 6.3 |
| 2.2 Conceptual analysis | 2.2.1, 2.2.2 | 2.1, 2.3, 2.7, 2.8, 4.2, 6.1 |
| 2.3 Boundary determination | 2.3.1, 2.3.2 | 2.1, 2.2, 2.4, 2.5, 2.6, 3.5, 4.3, 8.2 |
| 2.4 Abstraction and analytical levels | 2.4.1, 2.4.2 | 2.3, 2.6, 2.7, 3.1, 3.5, 8.2 |
| 2.5 Standpoint and interpretive inquiry | 2.5.1, 2.5.2 | 2.1, 3.9, 3.10, 4.4, 6.3, 6.8 |
| 2.6 Question classification and analytical purpose | 2.6.1, 2.6.2 | 2.5, 2.7, 6.8, 6.10, 8.1, 8.4, 8.8 |
| 2.7 Construction and transfer of abstractions | 2.7.1, 2.7.2, 2.7.3 | 2.2, 2.4, 2.5, 2.6, 2.8, 3.6, 3.8, 5.7, 6.10, 7.5 |
| 2.8 Representation and modeling | 2.8.1, 2.8.2, 2.8.3 | 2.7, 3.6, 6.9, 7.5, 8.7 |

### 3.0 Analysis of actuality

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 3.1 Structural thinking | 3.1.1, 3.1.2 | 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.9, 3.10, 5.5, 7.5 |
| 3.2 Functional thinking | 3.2.1, 3.2.2 | 3.1, 3.3, 3.9, 3.10, 4.7, 5.4, 5.5, 6.10, 7.5 |
| 3.3 Technical and mechanism-oriented thinking | 3.3.1, 3.3.2 | 3.2, 3.4, 3.5, 3.6, 3.10, 5.4, 6.10, 7.2 |
| 3.4 Material thinking | 3.4.1, 3.4.2 | 3.2, 3.3, 3.5, 5.6, 6.5, 6.9, 7.2 |
| 3.5 Relational and systemic thinking | 3.5.1, 3.5.2 | 2.3, 3.4, 3.6, 3.7, 3.8, 4.4, 7.3 |
| 3.6 Causal thinking | 3.6.1, 3.6.2 | 3.4, 3.5, 3.7, 3.8, 5.2, 6.1, 6.5, 6.8, 6.10, 8.5, 8.8 |
| 3.7 Processual and temporal thinking | 3.7.1, 3.7.2 | 3.5, 3.6, 3.8, 3.9, 7.3 |
| 3.8 Historical and contextual thinking | 3.8.1, 3.8.2 | 3.7, 3.9, 4.2, 4.4, 5.3, 7.3 |
| 3.9 Agent, institutional, and interpretive thinking | 3.9.1, 3.9.2 | 2.5, 3.8, 3.10, 4.4, 6.4, 6.10 |
| 3.10 Meaning, experience and aesthetic judgment | 3.10.1, 3.10.2, 3.10.3 | 3.9, 4.5, 6.8 |

### 4.0 Critical interrogation

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 4.1 Assumption analysis | 4.1.1, 4.1.2 | 2.2, 4.2, 4.3, 4.7, 5.3, 5.5, 6.1, 6.10 |
| 4.2 Constitutive and parametric critique | 4.2.1, 4.2.2 | 4.1, 4.3, 4.7, 5.3, 5.5, 6.8 |
| 4.3 Contradiction, constraint, and failure analysis | 4.3.1, 4.3.2 | 1.7, 1.8, 3.5, 3.6, 4.1, 4.2, 4.4, 4.5, 6.6, 6.7, 6.8, 6.10, 7.5 |
| 4.4 Power and dependency critique | 4.4.1, 4.4.2 | 1.7, 1.8, 3.5, 3.9, 4.3, 4.5, 6.7, 6.10 |
| 4.5 Ideological and normative critique | 4.5.1, 4.5.2 | 1.5, 4.1, 4.3, 4.4, 4.6, 5.1, 6.3, 6.8, 7.5 |
| 4.6 Epistemological critique and adversarial testing | 4.6.1, 4.6.2 | 4.1, 4.5, 6.1, 6.8, 8.5 |
| 4.7 Formation and revision of objectives | 4.7.1, 4.7.2, 4.7.3 | 3.2, 4.1, 4.4, 4.5, 4.6, 5.1, 6.3, 6.5, 6.10, 7.5 |

### 5.0 Analysis of possibility

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 5.1 Possibilistic thinking | 5.1.1, 5.1.2 | 4.2, 5.3, 5.4, 5.5, 5.6, 6.5 |
| 5.2 Counterfactual thinking | 5.2.1, 5.2.2 | 3.6, 5.1, 6.2, 6.8 |
| 5.3 Parametric and configurational thinking | 5.3.1, 5.3.2 | 4.2, 5.1, 5.5, 5.6, 5.7, 6.5 |
| 5.4 Functional equivalence and substitution | 5.4.1, 5.4.2 | 3.2, 3.3, 4.7, 5.1, 5.3, 5.5, 5.6, 5.7, 6.3, 6.6 |
| 5.5 Architectural and design thinking | 5.5.1, 5.5.2 | 3.1, 3.3, 5.1, 5.4, 5.6, 5.7 |
| 5.6 Modal differentiation and possibility frontier | 5.6.1, 5.6.2 | 4.7, 5.1, 5.4, 5.5, 5.7, 6.3, 6.5, 7.3 |
| 5.7 Discovery and intellectual creativity | 5.7.1, 5.7.2, 5.7.3 | 1.7, 1.8, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 6.1, 6.5, 6.6, 6.8, 7.3, 7.5, 8.6 |

### 6.0 Evaluation and intellectual judgment

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 6.1 Evidential and epistemic judgment | 6.1.1, 6.1.2 | 1.2, 1.7, 1.8, 4.6, 6.2, 6.3, 6.8, 6.9, 7.5, 8.8 |
| 6.2 Comparative and contextual judgment | 6.2.1, 6.2.2 | 3.8, 5.2, 6.1, 6.3, 6.8, 7.5 |
| 6.3 Normative reasoning and objective constitution | 6.3.1, 6.3.2 | 1.5, 4.5, 6.2, 6.4, 6.6, 6.8 |
| 6.4 Objective plurality and multi-agent judgment | 6.4.1, 6.4.2 | 3.9, 4.4, 6.3, 6.6, 6.7, 6.8 |
| 6.5 Feasibility, viability, and robustness reasoning | 6.5.1, 6.5.2 | 3.4, 5.4, 5.6, 6.3, 6.6, 6.7, 7.2 |
| 6.6 Trade-off and opportunity reasoning | 6.6.1, 6.6.2 | 4.3, 5.4, 6.3, 6.4, 6.5, 6.7 |
| 6.7 Distributional and consequence analysis | 6.7.1, 6.7.2 | 1.7, 2.3, 4.4, 4.7, 6.3, 6.5, 6.6, 6.8, 6.9, 6.10 |
| 6.8 Epistemic adjudication | 6.8.1, 6.8.2, 6.8.3 | 1.7, 1.8, 6.9, 6.10, 7.5, 8.2, 8.3, 8.7 |
| 6.9 Uncertainty, ignorance and adaptive judgment | 6.9.1, 6.9.2, 6.9.3 | 2.3, 6.5, 6.8, 6.10, 8.8 |
| 6.10 Meta-ethics of evaluation | 6.10.1, 6.10.2, 6.10.3 | 6.3, 6.6, 6.8, 6.9 |

### 7.0 Practical and transformative thinking

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 7.1 Practical judgment and intervention | 7.1.1, 7.1.2 | 3.2, 3.3, 4.7, 6.1, 6.6, 6.8, 6.9, 6.10, 7.2, 7.3, 7.4, 7.5 |
| 7.2 Capability and enabling-condition analysis | 7.2.1, 7.2.2 | 3.4, 3.5, 6.5, 7.1, 7.3, 7.4 |
| 7.3 Strategic and transition thinking | 7.3.1, 7.3.2 | 3.5, 4.4, 5.6, 7.1, 7.2, 7.4, 7.5 |
| 7.4 Experimental, adaptive, and reproductive thinking | 7.4.1, 7.4.2 | 3.5, 6.1, 6.5, 6.8, 7.1, 7.2, 7.3, 7.5, 8.5 |
| 7.5 Experimental design and iterative learning | 7.5.1, 7.5.2, 7.5.3 | 4.7, 5.7, 6.9, 6.10, 7.1, 7.4 |

### 8.0 Meta-methodological integration

| Component | Operations | Referenced components / rollups |
| --- | --- | --- |
| 8.1 Selection of intellectual operations | 8.1.1, 8.1.2 | 2.6, 8.2, 8.4, 8.5, 8.6, 8.8 |
| 8.2 Integration across levels and perspectives | 8.2.1, 8.2.2 | 1.8, 2.4, 3.5, 6.2, 8.1, 8.3, 8.4, 8.7 |
| 8.3 Resolution of methodological conflict | 8.3.1, 8.3.2 | 1.7, 4.6, 6.1, 6.4, 6.8, 8.2, 8.4, 8.5, 8.6, 8.7 |
| 8.4 Synthesis and provisional closure | 8.4.1, 8.4.2 | 1.7, 4.6, 6.1, 7.1, 8.2, 8.3, 8.5, 8.6, 8.8 |
| 8.5 Reflexivity and meta-methodological revision | 8.5.1, 8.5.2 | 8.6, 8.9 |
| 8.6 Intersubjective and collective inquiry | 8.6.1, 8.6.2, 8.6.3 | 1.8, 4.4, 6.8, 8.2, 8.3, 8.4, 8.7, 8.8 |
| 8.7 Methodological interoperability | 8.7.1, 8.7.2, 8.7.3 | 6.8, 8.2, 8.3, 8.4, 8.8 |
| 8.8 Methodological economy and closure | 8.8.1, 8.8.2, 8.8.3 | 2.1, 4.7, 8.1, 8.3, 8.4, 8.5, 8.6, 8.9 |
| 8.9 Methodological validation | 8.9.1, 8.9.2, 8.9.3 | 1.8, 8.1, 8.3, 8.4, 8.5, 8.6, 8.8 |

## 5. Revision and stewardship

Preserve identifiers when changes are editorial. A new operation or component requires an explicit version change, a maintained mapping from retired identifiers, and a review of relevant source and graph records. Before publication, assess relation candidates against original source passages and record accepted, rejected or revised linkages. A richer graph should improve navigation and transparency without converting intellectual pluralism into a rigid procedure.

The base reference is credited to Avery Rijos, © 2026, licensed CC BY 4.0. This proposed v1.4.1 technical supplement retains attribution to the base work and its licensing terms.
