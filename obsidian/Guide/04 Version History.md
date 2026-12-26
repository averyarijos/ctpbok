---
title: "Version History"
type: "version-history"
version: "1.4"
aliases: ["Release notes", "1.4.1", "1.4.2"]
tags: [ctpbok, ctpbok/moc]
source: "CTPBOK Reference Edition v1.4"
date: 2026-12-25
---

[[00 Start Here|CTPBOK]] › [[Guide/01 Contents]]

# VERSION 1.4.2 — DIGITAL, STRUCTURAL, MACHINE-READABLE, AND OBSIDIAN VAULT EXTENSION

Digital Version: [averyarijos.github.io/ctpbok](https://averyarijos.github.io/ctpbok/)

Obsidian Vault Edition: distributed as a self-contained `CTPBOK` folder for installation inside an existing Obsidian vault, and as a standalone Obsidian vault.

Version 1.4.2 extends the CTPBOK beyond its conventional document-based presentation. Building on the structured, machine-readable representation introduced in version 1.4.1, it adds an Obsidian vault edition through which the reference can be studied, searched, graphed, annotated, and used directly inside a personal knowledge base. The release provides complementary technical infrastructures through which the contents, classifications, relationships, and operational specifications of the CTPBOK can be inspected, queried, analyzed, visualized, integrated into software systems, connected to the reader's own notes and inquiry records, and used as a foundation for further computational and intellectual development.

The extension is designed to preserve the conceptual organization of the Reference Edition while making its underlying knowledge architecture more accessible both to computational systems and to individual readers working in interactive analytical environments. It does not replace the published reference manual or alter the contextual and non-prescriptive character of CTP.

## 1. Machine-readable knowledge representation

The release includes a comprehensive JSON representation of the CTPBOK, containing the extracted textual content and structured organization of the 680-page Reference Edition. The representation provides a foundation for computational access to the manual's domains, components, intellectual operations, definitions, explanations, procedures, and associated methodological guidance.

The machine-readable edition supports:

- Programmatic access to methodological concepts and operational specifications.
- Automated retrieval, indexing, classification, and filtering of knowledge.
- Integration with databases, knowledge-management systems, and analytical applications.
- Development of retrieval-augmented generation (RAG) architectures.
- Construction of domain-specific AI knowledge corpora.
- Comparative analysis of operations, components, and methodological classifications.
- Development of interactive reference applications and computational interfaces.

A companion JSON Schema provides a formal specification against which compatible data structures can be checked. This supports structural consistency, data exchange, and the development of applications that consume the CTPBOK as a structured knowledge resource.

## 2. Formal operation and component dependency architecture

The release introduces a formal, graph-based representation of the CTPBOK's internal architecture.

The dependency model contains 215 represented nodes and 2,523 typed relationships, connecting the hierarchical organization of the reference with its associated methodological relationships.

Its representation encompasses:

- Eight methodological domains.
- Sixty-four analytical components.
- 143 intellectual operations.
- Hierarchical relationships between domains, components, and operations.
- Cross-component and cross-domain relationships.
- Typed relationships representing different forms of methodological association and dependency.

The dependency architecture is represented through GraphML, a graph-interchange format compatible with network analysis and visualization environments.

The accompanying dependency-map CSV provides a tabular representation of the mapped relationships, supporting inspection, filtering, classification, and independent examination.

These representations make it possible to investigate the CTPBOK as an interconnected methodological knowledge system rather than exclusively as a linear document.

Potential applications include identifying relationships between intellectual operations, examining cross-domain dependencies, locating methodological connections, analyzing architectural coverage, and investigating how different operations contribute to broader analytical capabilities.

The graph is intended as an exploratory and traceability resource, not as a prescribed sequence of intellectual activities. Its mapped relationships must also be distinguished from mandatory dependencies: an association between operations does not establish that one operation must precede or require another in every inquiry. Source-linked candidate relationships remain open to examination and refinement.

## 3. Standardized intellectual operation metadata

Version 1.4.1 introduced, and version 1.4.2 retains, a standardized metadata representation for the 143 intellectual operations.

The accompanying operation-metadata CSV makes individual operations independently identifiable and systematically comparable across the reference architecture.

The standardized records preserve the operation's relationship to its parent component and domain, alongside its analytical definition and associated operational guidance.

The metadata architecture supports:

- Consistent identification and classification of intellectual operations.
- Traceability to their original location within the Reference Edition.
- Comparison of operations across domains and components.
- Examination of inputs, procedures, outputs, and methodological limitations.
- Identification of associated tools and techniques.
- Structured retrieval and indexing.
- Integration into external databases and analytical systems.

The metadata representation is intended to provide a common descriptive foundation for inspecting, comparing, and computationally processing the CTPBOK's intellectual operations. The same identifying structure is carried into the Obsidian edition, where each note's properties record its type, section identifier, domain, component, and parent, so that the vault and the machine-readable corpus describe the same architecture in compatible terms.

## 4. Dependency visualization and network analysis

The GraphML representation enables the CTPBOK's architecture to be imported into compatible graph visualization and network analysis applications.

This allows users to investigate the organization of the body of knowledge through interactive network representations, including:

- Domain-level architectural clusters.
- Component-level groupings.
- Individual intellectual operations.
- Directed and typed relationships.
- Cross-domain connections.
- Hierarchical and non-hierarchical relationships.
- Structural concentrations and relatively isolated areas of the architecture.

Such visualizations can facilitate architectural inspection, identification of relationships, exploration of methodological coverage, and examination of the internal organization of the reference.

The release provides the underlying graph data rather than a proprietary visualization application. Users may employ compatible external software to render, filter, analyze, and manipulate the graph. Within the Obsidian edition, the same architecture can also be explored locally through Obsidian's graph and backlink views and through an included Canvas map of the eight domains and their components, without requiring external software.

## 5. Obsidian vault edition

Version 1.4.2 adds a complete Obsidian vault edition of the CTPBOK Reference Edition v1.4. Where the machine-readable extension addresses computational systems, the vault edition addresses the individual reader: it turns the reference manual into a network of linked notes that can be consulted alongside, and connected directly to, the reader's own research, writing, teaching, and inquiry records.

The edition contains 533 Markdown notes: eight domains, 64 components, 143 intellectual operations, 11 applications, 67 quick-reference tables, six reusable forms, six editable worksheets, and the 163 Appendix D glossary terms as individual notes, together with guide, introduction, appendix, index, and template notes.

The conversion preserves the functionality of the document-based edition in Obsidian-native form:

- Every internal cross-reference in the Word edition is preserved as an Obsidian wikilink, including operation quick-reference links to their §10 tables, review-question links, figure links, Appendix B component and table links, and glossary section and see-also links.
- All 175 tables are converted to editable Markdown tables; the six worksheets remain blank and usable, and are also provided as Templates-plugin templates alongside an inquiry-record template.
- All 66 figures are embedded in place with their captions and alt-text descriptions, and collected in a linked list of figures and figure gallery.
- Heading hierarchy is preserved as note hierarchy and in-note headings, with breadcrumbs and Previous/Next navigation following the Word edition's order, so the reference can still be read sequentially as well as navigated by link, search, or graph.

Obsidian-native structures are added without requiring community plugins:

- YAML properties on every note — type, section identifier, domain, component, and parent — supporting Obsidian Bases views that list operations, components, and glossary terms as queryable tables.
- Section-number aliases, so any entry can be found from the quick switcher by number (for example `1.1.1` or `§6.8`), by title, or by glossary term.
- Maps of Content, a full index, and a Canvas architecture map for orientation at domain and component level.
- Graph, backlink, and outgoing-link navigation across domains, components, operations, tables, and glossary terms, making the reference's internal relationships inspectable in the course of ordinary reading.
- Analytical definitions and practical illustrations rendered as callouts, preserving the manual's standardized entry structure in a scannable form.

The vault can be installed as a self-contained `CTPBOK` folder inside an existing Obsidian vault — all links are path-qualified so they cannot collide with the host vault's notes, and no host-vault settings are altered — or opened as a standalone vault with core-plugin configuration included.

Because the notes are plain Markdown files under the reader's control, the edition supports uses a published document cannot: annotating operations in place, linking inquiry records and worksheets to the operations they used, building personal indexes and reading paths, and integrating the CTPBOK into an existing body of notes without surrendering that body of notes to a proprietary platform. Edits made in the vault are the reader's own; they do not flow back into the authoritative Reference Edition.

## 6. Technical documentation and release integrity

The release package includes a technical supplement documenting the machine-readable architecture, dependency representation, and standardized metadata.

It also includes an integrity manifest to support identification and verification of the distributed package contents.

The complete release is distributed as consolidated ZIP archives, accompanied by separately accessible technical files.

The package contains:

- Machine-readable CTPBOK JSON edition.
- Companion JSON Schema.
- GraphML dependency representation.
- Dependency-map CSV.
- Standardized operation-metadata CSV.
- Technical documentation in Markdown.
- Integrity manifest.
- Obsidian vault edition, as an in-vault `CTPBOK` folder archive and as a standalone vault archive, including figures, Bases views, Canvas map, templates, and an optional CSS snippet.

These resources are intended to support independent inspection, reproducibility of data processing, software integration, personal study and annotation, and subsequent development of the CTPBOK's computational architecture.

## 7. Computational, research, and personal knowledge applications

The machine-readable architecture, dependency representation, and Obsidian vault edition establish additional possibilities for research, software development, and individual intellectual practice.

Potential applications include:

- Knowledge graph development: transforming the CTPBOK into an interactive methodological knowledge graph.
- AI retrieval systems: retrieving relevant intellectual operations according to the characteristics of a particular inquiry.
- Methodological recommendation systems: investigating how analytical requirements can be associated with relevant operations without imposing a mandatory workflow.
- Analytical traceability: connecting conclusions and analytical records to the operations, definitions, and methodological criteria informing them.
- Architecture analysis: investigating the distribution, connectivity, and organization of methodological capabilities.
- Comparative methodological research: examining relationships between CTP and other methodological systems.
- Interactive reference environments: developing applications through which users can navigate domains, components, operations, definitions, procedures, and dependencies.
- Computational evaluation: developing experimental approaches for assessing methodological coverage, consistency, and retrieval quality.
- Personal knowledge management: studying the reference inside one's own vault, linking operations and glossary terms to research notes, drafts, and teaching materials, and recording inquiries with the included worksheet and inquiry-record templates.
- Collaborative and pedagogical use: sharing a common, linkable vocabulary of operations and terms across a research group, course, or organization, with each participant's annotations remaining under their own control.

These applications represent potential uses of the released technical infrastructure rather than demonstrated performance outcomes.

## 8. Relationship between the Reference Edition and the technical extensions

The original CTPBOK Reference Edition remains the principal publication and authoritative conceptual reference. Versions 1.4.1 and 1.4.2 introduce complementary representations intended to increase the accessibility, inspectability, interoperability, and extensibility of its underlying knowledge architecture.

The representations serve different but complementary purposes.

The document-based edition prioritizes conceptual explanation, methodological guidance, practical intelligibility, and human use. The machine-readable edition prioritizes structured representation, computational access, data interoperability, and architectural analysis. The Obsidian vault edition prioritizes personal study, annotation, local search and graph navigation, and direct use in live inquiry within the reader's own knowledge base.

None of these representations supersedes the others. The computational and vault editions should remain traceable to the published reference, and any discrepancies between representations should be treated as matters for editorial review. In particular, the Obsidian edition is a derived representation: Word pagination and page numbers are not reproduced, since Obsidian notes have no pages, and if the vault text and the Word edition ever differ, the Word edition governs.

The extensions do not establish that the CTPBOK constitutes an executable reasoning algorithm, an autonomous decision-making system, or a validated artificial intelligence methodology. They provide structured knowledge infrastructure upon which such applications may be developed and independently investigated.

Version 1.4.2 therefore represents a further expansion of the CTPBOK's modes of accessibility and application: from a methodological reference organized for human consultation, through a structured methodological knowledge system capable of supporting computational integration, to a working reference that lives inside the reader's own tools for thinking.

