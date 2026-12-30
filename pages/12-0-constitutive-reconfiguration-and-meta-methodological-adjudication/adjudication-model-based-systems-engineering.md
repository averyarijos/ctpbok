---
title: "12.4.7.5 Adjudication: Model-based systems engineering"
keywords: CTPBOK, constitutive reconfiguration
sidebar: mydoc_sidebar
permalink: adjudication-model-based-systems-engineering.html
folder: 12-0-constitutive-reconfiguration-and-meta-methodological-adjudication
---

# 12.4.7.5 Adjudication: Model-based systems engineering

[12.0 Constitutive Reconfiguration and Meta-Methodological Adjudication](12-0-constitutive-reconfiguration-and-meta-methodological-adjudication.html) › [12.4 Adjudication of Criticisms from Intellectual Traditions](12-4-adjudication-of-criticisms-from-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

This page adjudicates the reciprocal criticism in [11.7.5 Model-based systems engineering](tradition-model-based-systems-engineering.html), in the field [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html) and the school [Engineering, design and architecture](school-engineering-design-and-architecture.html). Section 12 is published in the web edition (December 30, 2026) and awaits a versioned deposit; the Zenodo Version 3.0 deposit remains the authoritative deposited edition. Nothing proposed here is author-approved or implemented. The register entry is [CR-11.7.5](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-5).

## 1. The strongest defensible criticism

CTP is an architecture of 8 domains, 64 components, and 143 operations, yet it maintains no formal model of itself: no typed relations between operations, no consistency checking across components, no impact analysis when a definition changes, and no generated views for different practitioners. Its cross-references are textual and manually maintained, so contradictions, orphaned operations, and stale labels can persist undetected.

The compliance artifact is a queryable structure: each operation with typed inputs, outputs, and relations; a consistency report listing orphans, cycles, undefined terms, and conflicting definitions; and an impact query showing what a proposed definition change touches. CTP theorizes abstraction in §§2.7–2.8 yet does not specify, for its own diagrams and taxonomies, the semantics a modeler would demand: what a link means, what a level contains, what would count as an inconsistency. A body of knowledge about technical thinking that cannot be queried as a structure is, by MBSE standards, a document pretending to be a system.

## 2. Philosophical and methodological basis

MBSE holds that a single authoritative model, from which views are generated, reduces the inconsistency that document sets accumulate. Its epistemology is structural: consistency, traceability, and simulation are ways of discharging claims about a system before it is built. It presupposes requirements engineering for what it traces and systems engineering for the life cycle it serves.

Its limits bound the criticism. Benefits are hard to isolate from concurrent process improvements, many adoptions duplicate documents rather than replace them, tool interoperability is poor, and notation fluency is mistaken for judgment. Formalization demanded of domains whose structure does not survive it, such as political negotiation, is overextension.

## 3. Affected constitutive parameters

The criticism bears on [P-A2 Sixty-four components and 143 operations](12-6-constitutive-parameter-analysis.html#p-a2-sixty-four-components-and-143-operations), because a counted architecture implies checkable relations among its parts; on [P-A3 The intellectual operation as unit of analysis](12-6-constitutive-parameter-analysis.html#p-a3-the-intellectual-operation-as-unit-of-analysis), because an untyped unit cannot be composed or checked; on [P-O5 Methodological interoperability rules](12-6-constitutive-parameter-analysis.html#p-o5-methodological-interoperability-rules), because interoperability is asserted without a representation in which conflicts could be detected; and on [P-A7 The body-of-knowledge reference form](12-6-constitutive-parameter-analysis.html#p-a7-the-body-of-knowledge-reference-form), because the form presents structure it does not enforce.

Implicated components include [2.8 Representation and modeling](2-8-representation-and-modeling.html#28-representation-and-modeling), [2.7 Construction and transfer of abstractions](2-7-construction-and-transfer-of-abstractions.html#27-construction-and-transfer-of-abstractions), [2.4 Abstraction and analytical levels](2-4-abstraction-and-analytical-levels.html#24-abstraction-and-analytical-levels), and [8.7 Methodological interoperability](8-7-methodological-interoperability.html#87-methodological-interoperability).

## 4. Classification of the criticism

**Genuine deficiency, with a contextual limitation.** The absence of typed relations and consistency checking is demonstrable, and its costs, orphaned operations and stale cross-references, are observable in any large manually maintained corpus. The limitation is that full formal modeling is proportionate only where change impact and cross-discipline consistency are dominant risks; elsewhere a partial, purpose-bound model is the defensible form.

## 5. The strongest defensible response

CTP can reply that model consistency is not warrant. §1.7 requires correspondence to the world, not only internal coherence, and a perfectly consistent architecture could still be wrong about inquiry. CTP's own §2.8 insists a model state what it retains, excludes, and can support, which licenses refusing a formal model whose exclusions would distort judgment. [4.1 Assumption analysis](4-1-assumption-analysis.html#41-assumption-analysis) likewise exposes assumptions formalization hides.

Revision is therefore partial modeling: type the relations that carry maintenance and traceability, such as depends-on, refines, contradicts, and supersedes, and leave interpretive relations in prose where typing would falsify them. Retention of a purely textual architecture is harder to defend as the corpus grows.

## 6. Limits of the response

Invoking the limits of formalization does not answer the maintenance point. CTP already contains structured data for sections, glossary, and traditions; the question is why operations, its central unit, are the least structured part. Without typed relations, impact analysis for a definition change is manual search and memory, and the register cannot show what a proposed revision touches. Contradictions between components can then persist because nothing is positioned to detect them.

The response also risks self-sealing: informality is defended as fidelity to judgment, while the specific inconsistencies informality permits go unexamined.

## 7. Alternative configurations

First, **partial typed model**: operations, components, and relations in a machine-readable registry, with consistency and orphan checks run on revision, under [Architecture A: Incremental refinement](12-7-alternative-methodological-architectures.html#architecture-a-incremental-refinement). Second, **generated views**: practitioner views by uncertainty type or domain, generated from the registry rather than hand-maintained, so views cannot drift from the model. Third, **full formalization** in a systems modeling language, which would substitute a modeling discipline for the reference form, approaching [Architecture B: Component substitution](12-7-alternative-methodological-architectures.html#architecture-b-component-substitution) at the level of representation.

The first two meet the criticism proportionately. The third should be rejected unless evidence shows the partial model cannot catch the inconsistencies that matter, given tool lock-in and modeling cost.

## 8. Wider architectural implications

A typed registry makes [adjudication of requirements engineering](adjudication-requirements-engineering.html) operation contracts enforceable and gives [adjudication of software engineering and agile methods](adjudication-software-engineering-and-agile-methods.html) something to regression-test. It also creates a second artifact to maintain, and MBSE's own record warns that models duplicating documents double maintenance. The registry must therefore be generated from, or generate, the text, not sit beside it as a rival source of truth.

Typing relations also forces decisions CTP has deferred: whether an operation depends on another or merely resembles it, and whether a cross-reference is evidence, analogy, or navigation.

## 9. Evidential and argumentative requirements

Evidence required: a consistency report on the current corpus showing what manual maintenance has missed, such as orphans, undefined terms, or contradictory definitions, and a demonstration that an impact query catches downstream effects a text search misses. Counter-evidence would include a report finding only trivial defects at high modeling cost, supporting a lighter registry. Argumentatively, proponents must specify relation semantics and what counts as an inconsistency in advance; a model whose checks cannot fail is decoration.

## 10. Provisional disposition

**Investigate further, and extend.** Provisionally record [CR-11.7.5](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-5) as a proposal for a partial typed registry of operations and relations with consistency, orphan, and impact checks, piloted before any commitment to full formalization. This is proposed for authorial review, not approved or implemented.

## References

- INCOSE. *Systems Engineering Handbook: A Guide for System Life Cycle Processes and Activities*. Wiley.
- Friedenthal, S., Moore, A., and Steiner, R. *A Practical Guide to SysML: The Systems Modeling Language*. Morgan Kaufmann.
- Object Management Group. *OMG Systems Modeling Language (SysML)*.
- Estefan, J. A. "Survey of Model-Based Systems Engineering (MBSE) Methodologies." INCOSE, 2008.
- Madni, A. M., and Sievers, M. "Model-Based Systems Engineering: Motivation, Current Status, and Research Opportunities." *Systems Engineering*, 2018.
- Dori, D. *Model-Based Systems Engineering with OPM and SysML*. Springer, 2016.
