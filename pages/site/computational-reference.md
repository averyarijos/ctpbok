---
title: "Computational reference"
keywords: CTPBOK, Noesis, machine-readable, JSON Schema
sidebar: mydoc_sidebar
permalink: computational-reference.html
folder: site
---

# Computational reference

![Methodological knowledge; Structured representation and validation; Separate context-sensitive execution system.](images/v3-dev/method-computational-reference.png)

*Analytical aid: Methodological knowledge; Structured representation and validation; Separate context-sensitive execution system.*

The CTPBOK defines methodological knowledge; its structured representation provides stable identifiers, operation descriptions and context-sensitive relationships for potential computational consumers. It is distinct from an execution environment such as the proposed Noesis Kernel.

- [Registry archive (development draft)](assets/data/ctpbok-registry-draft.zip)
- [Registry manifest and file checksums](assets/data/ctpbok-registry-manifest.json)

## Representation

The registry includes eight domains, 64 components, 143 operation records, a JSON Schema, a relationship graph, a terminology registry, and candidate scholarly mappings.

Each operation retains its source location and text. The provisional contract additionally contains categorized question and focus labels, input information slots, expected outputs, natural-language quality, applicability and closure guidance, conditional handoff descriptions and limitations. Optional inputs, formal dependencies, alternatives and some reopening conditions remain unclassified where the available editorial specification does not justify a machine-enforceable distinction. A null field signals unestablished semantics, not the absence of relevance.

Three layers are intentionally separate:

1. **Methodological knowledge:** the reference's intellectual operations, definitions, guidance and limitations.
2. **Computational representation:** structured records, identifiers, schema, typed links and traceable source references.
3. **Execution:** any implementing system's own inquiry state, operation selection, resource and permission management, verification, evaluation and revision.

JSON plus JSON Schema is used for portable interchange and structural validation. A machine can read and validate the documents; that does not demonstrate machine performance of an intellectual operation. A contextual handoff is not an unconditional prerequisite. A lexical candidate reference is not an executable graph edge.

The registry is a development draft, not an authoritative v3.0 release. The methodology remains subject to revisability and human judgment.
