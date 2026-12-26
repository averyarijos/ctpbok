# CTPBOK v1.4.1 release companion

Author of CTPBOK: Avery Rijos. Base reference: v1.4 (December 25, 2026), CC BY 4.0.

This package is the proposed **v1.4.1 technical supplement**, not a replacement for the illustrated v1.4 Word/PDF. The source DOCX could be consulted through its complete Library text extraction, but its original editable bytes were not available to update. No design or image content is included in JSON.

## Contents

- `CTPBOK-Reference-Edition-v1.4.1-Technical-Supplement.md`: Technical specification and component-level map.
- `CTPBOK-Reference-Edition-v1.4.1.json`: full 680-page source text extraction with structured metadata, architecture, graph and locators.
- `CTPBOK-Schema-v1.4.1.json`: JSON Schema 2020-12.
- `CTPBOK-Dependency-Map-v1.4.1.csv`: evidence-linked directed typed graph as edge list.
- `CTPBOK-Dependency-Map-v1.4.1.graphml`: graph import for analysis/visualization.
- `CTPBOK-Operation-Metadata-v1.4.1.csv`: one record per operation.

## Semantics

Containment is hierarchy only. For analytical links, the graph goes from the referring source node to the referenced target; this does not prove an actual input-output, prerequisite, or causal relationship. Candidate classifications are generated from reference activity and wording, with source excerpts retained for author adjudication. Rollups come from child operations and preserve edge provenance. Cycles are allowed. Do not derive a mandatory execution sequence.

## Integrity

- domains: 8
- components: 64
- operations: 143
- source_pages: 680
- source_lines: 32184
- nodes: 215
- edges: 2523
- missing_required_operation_fields: 0
- missing_quick_reference_fields: 0
- optional_completion_check_present: 118

Validated against the schema keywords implemented in a local validator, hierarchy, graph endpoint and index integrity, source locators, procedure numbering, CSV counts, and source-page coverage. Candidate relations are an editorial proposal, not empirical validation.
