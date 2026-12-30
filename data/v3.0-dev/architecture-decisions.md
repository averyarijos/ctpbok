# Architectural decisions — v3.0 development checkpoint

**Status:** Draft decisions for Avery Rijos's review. This is not a release or an updated public reference.

## ADR-001 — Separate the living source from release artifacts

The current live Jekyll site is built from `pages/`, not the legacy `build.py`. The v2.0 Word/PDF remains the authoritative publication (DOI 10.5281/zenodo.25736733); the articles are its checked derivative. Treat pinned v2.0 Markdown as an immutable migration baseline. Future approved v3.0 changes should be authored once in reviewed source articles plus structured metadata; build verification must detect drift. Export Word/PDF and the release archive from the approved source only after fidelity tests and author decision on authority status. Do not represent the v3 draft as an authoritative publication.

## ADR-002 — Minimum viable structured representation

| Candidate | Appropriate use | Cost / limitation |
|---|---|---|
| JSON + JSON Schema | Canonical interchange and automated structural validation | Does not by itself establish semantic validity |
| YAML | Convenient hand-editing / supplementary input | Parser and typing variation; avoid maintaining duplicate canonical records |
| JSON-LD | Later linked-data interoperability and external identifiers | Requires a stable context and meaningful relation vocabulary |
| RDF | Optional export for graph interoperability | Adds triple-model and query complexity for a graph currently manageable in JSON |
| OWL | Later formal inference where precise axioms are validated | Premature axiomatization risks making contextual guidance falsely universal |

Select JSON plus JSON Schema for the draft registry; retain human-friendly Markdown as authoritative prose during migration. Use typed graph edges and identifiers. Consider JSON-LD/RDF exports after the relationship vocabulary is adjudicated. Do not assert OWL class equivalences or necessary prerequisites based on lexical cross-references.

## ADR-003 — Separate three layers

1. Methodological knowledge: definitions, scope, operations, procedures, limits, quality and closure guidance.
2. Representation: typed records, provenance, stable IDs, graph edges, schema, registries and interfaces.
3. Execution: Noesis's own context-sensitive selection, orchestration, invocation, evidence collection, judgment and revision mechanisms.

A valid record is not evidence that an algorithm can perform the operation. Null means not yet semantically reviewed, not an empty set or impossibility. A reference edge is not an executable dependency. The pilot registry holds the original v2 guidance under `source_fields`; future reviewed structured metadata is separate. Preserve the original text and attach authored semantic overlays rather than silently replacing it.

## ADR-004 — Visual semantics

Every substantive reference section should have a graphical aid that makes its actual intellectual content easier to understand: domain architecture, component distinctions, operation steps or decisions, worked-case evidence, or tools/workflows. Existing figures count only after fit and accessibility review. The visual inventory covers all 163 source articles, including administrative material, and all 143 unique operations; no administrative exemptions are assumed approved. Include a title, meaningful visual relationships, concise caption, alt text, source section, and an accessible equivalent. Use graphical formats suited to the concept, not decorative stock images, generic icons, or repetitive process diagrams. Label conceptual illustrations, examples and empirical data differently. Avoid asserting a mandatory order, causality, or quantified relationship where the reference does not establish it. Use source-controlled diagrams and responsive images; validate visual-label consistency, mobile readability, contrast, and alt text.

## ADR-005 — Navigation

Keep all existing page routes and operation anchors. Mark the current link with aria-current="page"; center it within the table-of-contents scroll container, not the article. If server markup fails to match, resolve the current URL ignoring fragments and queries. On mobile run the reveal after opening the sidebar. Preserve article anchor navigation and existing search behavior. Include regression checks across direct links, cross-page clicks, mobile, fragment links, history navigation, and deep sections.
