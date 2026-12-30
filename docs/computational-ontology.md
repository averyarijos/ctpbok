# Computational ontology — draft specification

The model represents methodological knowledge, not software execution. An implementing system such as Noesis may use these records to support selection and review, but must establish its own capability model, inquiry state, execution policies, evaluation procedures and authorization rules.

## Entity model

| Entity | Identity | Key relationships |
|---|---|---|
| Domain | Number ending in .0 | contains Component |
| Component | Two-part section ID | belongs to Domain; contains Operation |
| Operation | Three-part section ID | contextual links, source record, scholarly annotation |
| Terminology entry | term:normalised-label | preferred label, definition, exact see-also targets, references to methodological entities |
| Source | Stable bibliography ID | citation/URL, locator, access state, source-specific affinity and limits |
| Comparative annotation | Entity ID and source ID | relationship type and bounded rationale |
| Procedure step | Operation ID plus ordinal | natural-language action guidance; ordinals apply to the source procedure, not operation scheduling |
| Contextual link | Source operation, target operation and type | condition and source/decision basis |

Names are descriptive; IDs identify entities across versions. IDs are never reused for substantively unrelated operations. A v2 source span is an immutable provenance anchor, not a claim that a v3 rendered page has the same source line numbers. The release asset has checksums for each exported record. Version and source commit are recorded independently.

## Operation contract

The JSON schema contains required field names for source identity, the exact original operation prose and ordered source procedure, structured semantic labels, relationships, limitations and comparative provenance. Required information slots are proposed data needs: if evidence is unavailable, a system must retain that absence and qualify or suspend its output rather than invent evidence. Natural-language applicability and preconditions are not executable Boolean guards. Null denotes unestablished semantic classification, not a universal negative. An empty array means no relationship of that kind is asserted in the present registry, not that no relationship is possible.

Use the domain-specific question type as a selection hint, not a classifier with guaranteed completeness. A system may combine operation contracts if their outputs share compatible units, meanings, scope and conditions. The user of the registry must determine whether such integration is appropriate.

## Relationship semantics

- contains: architectural membership; not sequencing or causation.
- candidate_reference: literal numeric cross-reference extracted from prose; may include incidental numerical matches; not an execution edge.
- complements: the operations can contribute distinguishable functions in an inquiry under the stated condition; symmetric meaning; the graph stores one directed record.
- may_handoff_to: the source operation can hand an output or unresolved issue to the target under the stated condition; directed and non-transitive.
- reuses_output_of: when the target has already produced an adequate record, the source operation may use it; directed and conditional.

No unconditional operational dependency, logical class equivalence or causal effect is inferred from these relations. Cycles in contextual handoffs may be intentional: they permit revision. Containment is acyclic and exact; no inference requires a fixed traversal path.

## Serialization and synchronization

JSON and JSON Schema are selected for interchange and structural verification. Markdown remains the source for approved intellectual prose; the v3 metadata overlay supplies additional interpretation and relationship records. A source hash detects modification of the v2 provenance snapshot. The reading map and registry export are generated from the structured data. Search is built from the authoritative route/operation index. CSV/TSV editorial tables are inputs to deterministic generation; do not independently edit generated records. RDF/OWL and JSON-LD remain possible future exports when the ontology's semantic constraints and graph consumers justify their cost.

A machine can validate the shape and reference integrity of this draft, not infer warranted truth or validate the reference's application. Missing metadata ought to be resolved through editorial review or handled as explicit uncertainty, not assumed absent.
