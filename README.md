# CTPBOK Digital Reference Platform and Obsidian Vault

Standalone static reference platform and Obsidian vault edition for *The CTP
Body of Knowledge (CTPBOK)* by Avery Rijos. The Word/PDF Reference Edition
v1.4 is the authoritative publication; the platform and vault are checked
derivatives. The platform is generated from the v1.4.1 machine-readable
companion, making the architecture navigable, searchable and computationally
accessible; the vault makes it studyable and usable inside a personal
knowledge base. Content and data: CC BY 4.0 (see [LICENSE](LICENSE)).

**Digital version:** [averyarijos.github.io/ctpbok](https://averyarijos.github.io/ctpbok/)

**Published editions on Zenodo:** [all versions, DOI 10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933)
· [v1.3 record](https://zenodo.org/records/25642890)
· [v1.1, DOI 10.5281/zenodo.25641623](https://doi.org/10.5281/zenodo.25641623).
The v1.4 edition and the v1.4.1/v1.4.2 companions in this repository are not
yet deposited; their Zenodo version DOI will be added here when published.

## VERSION 1.4.2 — DIGITAL, STRUCTURAL, MACHINE-READABLE, AND OBSIDIAN VAULT EXTENSION

Digital Version: [averyarijos.github.io/ctpbok](https://averyarijos.github.io/ctpbok/)

Obsidian Vault Edition: in this repository under [`obsidian/`](obsidian/) (see "Using the Obsidian vault" below); also distributed as a self-contained `CTPBOK` folder for installation inside an existing Obsidian vault, and as a standalone Obsidian vault.

Version 1.4.2 extends the CTPBOK beyond its conventional document-based presentation. Building on the structured, machine-readable representation introduced in version 1.4.1, it adds an Obsidian vault edition through which the reference can be studied, searched, graphed, annotated, and used directly inside a personal knowledge base. The release provides complementary technical infrastructures through which the contents, classifications, relationships, and operational specifications of the CTPBOK can be inspected, queried, analyzed, visualized, integrated into software systems, connected to the reader's own notes and inquiry records, and used as a foundation for further computational and intellectual development.

The extension is designed to preserve the conceptual organization of the Reference Edition while making its underlying knowledge architecture more accessible both to computational systems and to individual readers working in interactive analytical environments. It does not replace the published reference manual or alter the contextual and non-prescriptive character of CTP.

### 1. Machine-readable knowledge representation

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

### 2. Formal operation and component dependency architecture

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

### 3. Standardized intellectual operation metadata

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

### 4. Dependency visualization and network analysis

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

### 5. Obsidian vault edition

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

### 6. Technical documentation and release integrity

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

### 7. Computational, research, and personal knowledge applications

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

### 8. Relationship between the Reference Edition and the technical extensions

The original CTPBOK Reference Edition remains the principal publication and authoritative conceptual reference. Versions 1.4.1 and 1.4.2 introduce complementary representations intended to increase the accessibility, inspectability, interoperability, and extensibility of its underlying knowledge architecture.

The representations serve different but complementary purposes.

The document-based edition prioritizes conceptual explanation, methodological guidance, practical intelligibility, and human use. The machine-readable edition prioritizes structured representation, computational access, data interoperability, and architectural analysis. The Obsidian vault edition prioritizes personal study, annotation, local search and graph navigation, and direct use in live inquiry within the reader's own knowledge base.

None of these representations supersedes the others. The computational and vault editions should remain traceable to the published reference, and any discrepancies between representations should be treated as matters for editorial review. In particular, the Obsidian edition is a derived representation: Word pagination and page numbers are not reproduced, since Obsidian notes have no pages, and if the vault text and the Word edition ever differ, the Word edition governs.

The extensions do not establish that the CTPBOK constitutes an executable reasoning algorithm, an autonomous decision-making system, or a validated artificial intelligence methodology. They provide structured knowledge infrastructure upon which such applications may be developed and independently investigated.

Version 1.4.2 therefore represents a further expansion of the CTPBOK's modes of accessibility and application: from a methodological reference organized for human consultation, through a structured methodological knowledge system capable of supporting computational integration, to a working reference that lives inside the reader's own tools for thinking.

## Repository contents

- **Digital reference platform** (repository root): 8 domains, 64 components,
  143 operations — one stable URL each; 163 glossary terms (Appendix D) and
  66 figures; field-aware full-text search, diagnostic router, relation-graph
  explorer; per-entry JSON and Markdown, whole-corpus JSON, schema, CSV,
  GraphML. Candidate relations are labeled as such; hierarchy is not a
  workflow.
- **Obsidian vault edition** ([`obsidian/`](obsidian/)): 533 Markdown notes
  (8 domains, 64 components, 143 operations, 11 applications, 67
  quick-reference tables, 6 forms, 6 worksheets, 163 glossary terms), 66
  figures with captions and alt text, Bases views, a Canvas architecture map,
  and worksheet templates. No community plugins required.

## Using the Obsidian vault

1. Clone this repository.
2. Restore the binary files (figure PNGs and the authoritative DOCX), which
   are stored as base64 text because the publishing route accepts text files
   only:

   ```bash
   python3 obsidian/restore-binaries.py
   ```

3. In Obsidian, open the `obsidian/` folder as a vault and start from
   `00 Start Here.md`. The `.b64` files can be deleted after restoring.

To use the vault inside an existing vault instead, copy the `obsidian/`
folder's contents into a `CTPBOK` folder in that vault after restoring the
binaries; note that the standalone edition's links are unprefixed, so the
in-vault folder archive (path-qualified links) is the better route for that
use.

## Build the platform locally

```bash
pip install -r requirements.txt
python build.py        # writes dist/
python -m http.server --directory dist 8000
```

The build is self-contained: `data/v1.4.1/` holds the frozen companion
release and `data/derived/` holds glossary/figure extraction cached from the
authoritative DOCX, so CI does not need the Word file.

## Deploy on GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. In the repository: **Settings → Pages → Build and deployment →
   Source: GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) builds `dist/` and
   deploys it on every push to `main`.
4. The site appears at `https://<username>.github.io/<repository>/`.
   All internal links are relative, so a project subpath works; add a
   `CNAME` file in `dist/` generation later for a custom domain.

## Editorial governance

`data/v1.4.1/editorial-overlay.json` (generated into `dist/data/`) is where
author adjudications of candidate relations belong. Regeneration must never
overwrite adjudications. Stable IDs never change meaning within an edition;
retired IDs should keep a tombstone page pointing to their successor.

## License and citation

Licensed under [CC BY 4.0](LICENSE). Attribute Avery Rijos, link the license,
and indicate changes. Citation metadata is in [CITATION.cff](CITATION.cff);
the all-versions DOI is [10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933).
