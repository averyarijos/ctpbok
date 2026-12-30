---
title: "12.4.7.7 Adjudication: Software engineering and agile methods"
keywords: CTPBOK, constitutive reconfiguration
sidebar: mydoc_sidebar
permalink: adjudication-software-engineering-and-agile-methods.html
folder: 12-0-constitutive-reconfiguration-and-meta-methodological-adjudication
---

# 12.4.7.7 Adjudication: Software engineering and agile methods

[12.0 Constitutive Reconfiguration and Meta-Methodological Adjudication](12-0-constitutive-reconfiguration-and-meta-methodological-adjudication.html) › [12.4 Adjudication of Criticisms from Intellectual Traditions](12-4-adjudication-of-criticisms-from-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

This page adjudicates the reciprocal criticism in [11.7.7 Software engineering and agile methods](tradition-software-engineering-and-agile-methods.html), in the field [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html) and the school [Engineering, design and architecture](school-engineering-design-and-architecture.html). Section 12 is published in the web edition (December 30, 2026) and awaits a versioned deposit; the Zenodo Version 3.0 deposit remains the authoritative deposited edition. Nothing proposed here is author-approved or implemented. The register entry is [CR-11.7.7](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-7).

## 1. The strongest defensible criticism

CTP has no test suite for its operations, no continuous integration of revisions, and no deprecation policy for superseded components. Its operations are stated without worked examples stable enough to regression-test a revision against, so a change to one component can silently break the guidance of another, and no check reports the break.

The compliance artifacts are familiar and absent: a regression corpus of worked inquiries with expected judgments, run whenever the text changes; a deprecation notice stating what supersedes an operation and what prior users should do; and a feedback backlog in which proposed improvements are prioritized against evidence of use, on a stated cadence. Agile practice adds the tempo criticism: CTP theorizes adaptive judgment but provides no cadence, no feedback mechanism from practitioners, and no prioritization discipline. Its artifact is maintained like a book, in a domain that learned artifacts maintained like books decay. Versioned deposits alone do not answer this, because a version number without tests does not show what a revision broke.

## 2. Philosophical and methodological basis

Software engineering learned, through repeated failure, that change is normal and must be made safe by version control, automated testing, and small reversible increments. Agile methods add an epistemology of feedback: requirements are hypotheses, working output is evidence, and cycle length should match feedback latency and irreversibility.

Its limits bound the criticism. Agile as implemented often retains command-and-control under new vocabulary, velocity metrics become surveillance, and the product-owner model concentrates normative authority. Sprint logic applied to problems whose feedback cycles are years long, such as research or infrastructure, is overextension. The tradition also underweights maintenance, accessibility, and platform externalities, which is ironic given the criticism it makes here.

## 3. Affected constitutive parameters

The criticism bears on [P-G2 Versioned open publication](12-6-constitutive-parameter-analysis.html#p-g2-versioned-open-publication), because versioning without regression evidence does not show continuity; on [P-G4 The revision register mechanism](12-6-constitutive-parameter-analysis.html#p-g4-the-revision-register-mechanism), because a register without prioritization against use is an unranked list; on [P-G5 Maintainer-reviewed open contribution](12-6-constitutive-parameter-analysis.html#p-g5-maintainer-reviewed-open-contribution), because contribution without feedback cadence leaves proposers without response discipline; on [P-A7 The body-of-knowledge reference form](12-6-constitutive-parameter-analysis.html#p-a7-the-body-of-knowledge-reference-form), whose book-like maintenance is the object of criticism; and on [P-O2 Proportionality and methodological economy](12-6-constitutive-parameter-analysis.html#p-o2-proportionality-and-methodological-economy), because small batches and deferred commitment are economy claims CTP makes for inquiry but not for itself.

Implicated components include [7.4 Experimental, adaptive, and reproductive thinking](7-4-experimental-adaptive-and-reproductive-thinking.html#74-experimental-adaptive-and-reproductive-thinking), [7.5 Experimental design and iterative learning](7-5-experimental-design-and-iterative-learning.html#75-experimental-design-and-iterative-learning), [8.8 Methodological economy and closure](8-8-methodological-economy-and-closure.html#88-methodological-economy-and-closure), and [9.4 Development and revision of the body of knowledge](9-4-development-and-revision-of-the-body-of-knowledge.html#94-development-and-revision-of-the-body-of-knowledge).

## 4. Classification of the criticism

**Genuine deficiency, with a contextual limitation.** The missing regression corpus, deprecation policy, and feedback prioritization are demonstrable. The limitation is tempo: inquiry feedback is slower and less binary than software feedback, so cadence and test forms must be adapted, not copied. A worked example cannot assert an expected judgment the way a unit test asserts an output without begging the judgment in question.

## 5. The strongest defensible response

CTP can reply that its adaptive judgment, small-batch economy, and requirements-as-hypotheses equivalents were developed for inquiry, where feedback latency differs, and that [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html#47-formation-and-revision-of-objectives) exposes backlog priorities as political decisions presented as queue order. It need not adopt ceremonies to adopt maintenance discipline.

Revision is the defensible outcome: regression examples that test structural properties, such as whether a revision still routes a stated uncertainty to a stated operation and preserves a minority conclusion, rather than asserting final judgments. Retention of book-like maintenance is not defended once the corpus is large and versioned.

## 6. Limits of the response

Different feedback latency does not excuse absent feedback. If no practitioner evidence reaches the register on any cadence, revision priorities reflect authorial attention rather than use, and components persist untested, the symmetry concern §11.12 records. Without deprecation, superseded guidance remains citable with no signal, and users cannot tell whether they follow current or retired operations, compounding the baseline problem in [adjudication of systems engineering](adjudication-systems-engineering.html).

Structural regression tests also have a limit: they can show a revision did not break routing or records, not that judgment improved. That claim still requires the comparative evidence [adjudication of design science](adjudication-design-science-and-the-sciences-of-the-artificial.html) demands.

## 7. Alternative configurations

First, **regression corpus and deprecation policy**: stable worked inquiries re-run on revision, with supersession notices, under [Architecture A: Incremental refinement](12-7-alternative-methodological-architectures.html#architecture-a-incremental-refinement). Second, **evidence-prioritized backlog**: register entries ranked by observed use, failure reports, and consequence, reviewed on a stated cadence proportionate to feedback latency. Third, **distributed maintenance**: practitioner maintainers for defined areas, approaching [Architecture E: Decentralized and distributed methodology](12-7-alternative-methodological-architectures.html#architecture-e-decentralized-and-distributed-methodology), which changes governance and should be argued separately.

The first two meet the criticism without importing sprint ritual. Velocity-style metrics for revision should be rejected: they measure throughput where the question is judgment quality.

## 8. Wider architectural implications

A regression corpus gives [adjudication of model-based systems engineering](adjudication-model-based-systems-engineering.html) checks something to run against and gives the incident registry proposed in [adjudication of resilience and safety engineering](adjudication-resilience-and-safety-engineering.html) a route into revision. It also makes maintenance cost visible, which bears on whether 64 components and 143 operations are affordable to keep correct, not only to learn.

The danger is freezing worked examples into orthodoxy, so that a revision improving judgment fails because it changes an expected routing. Corpus entries therefore need their own revision and retirement discipline.

## 9. Evidential and argumentative requirements

Evidence required: revisions run against the corpus with breaks reported and adjudicated, deprecation notices users can act on, and backlog decisions traceable to use or failure evidence. Counter-evidence would include a corpus that never catches a break, indicating tests too weak, or that blocks every substantive revision, indicating tests too rigid. Argumentatively, proponents must state cadence and prioritization criteria in advance and show they do not simply encode the maintainer's preferences as queue order.

## 10. Provisional disposition

**Refine, and extend.** Provisionally record [CR-11.7.7](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-7) as a proposal for a structural regression corpus, a deprecation policy, and an evidence-prioritized revision backlog on a stated cadence, while rejecting velocity metrics and sprint ritual for inquiry. This is proposed for authorial review, not approved or implemented.

## References

- Beck, K., et al. "Manifesto for Agile Software Development." 2001.
- Brooks, F. P. *The Mythical Man-Month*. Addison-Wesley, 1975.
- Sommerville, I. *Software Engineering*. Pearson.
- Schwaber, K., and Sutherland, J. *The Scrum Guide*.
- Humble, J., and Farley, D. *Continuous Delivery*. Addison-Wesley, 2010.
- Forsgren, N., Humble, J., and Kim, G. *Accelerate: The Science of Lean Software and DevOps*. IT Revolution, 2018.
