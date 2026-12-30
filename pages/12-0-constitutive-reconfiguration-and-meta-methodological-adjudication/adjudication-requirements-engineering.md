---
title: "12.4.7.4 Adjudication: Requirements engineering"
keywords: CTPBOK, constitutive reconfiguration
sidebar: mydoc_sidebar
permalink: adjudication-requirements-engineering.html
folder: 12-0-constitutive-reconfiguration-and-meta-methodological-adjudication
---

# 12.4.7.4 Adjudication: Requirements engineering

[12.0 Constitutive Reconfiguration and Meta-Methodological Adjudication](12-0-constitutive-reconfiguration-and-meta-methodological-adjudication.html) › [12.4 Adjudication of Criticisms from Intellectual Traditions](12-4-adjudication-of-criticisms-from-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

This page adjudicates the reciprocal criticism in [11.7.4 Requirements engineering](tradition-requirements-engineering.html), in the field [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html) and the school [Engineering, design and architecture](school-engineering-design-and-architecture.html). Section 12 is published in the web edition (December 30, 2026) and awaits a versioned deposit; the Zenodo Version 3.0 deposit remains the authoritative deposited edition. Nothing proposed here is author-approved or implemented. The register entry is [CR-11.7.4](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-4).

## 1. The strongest defensible criticism

What, exactly, is required of a CTP-guided inquiry, and how would anyone verify that it satisfied the requirement? CTP's operations are stated as intellectual moves without acceptance criteria, environment assumptions, or traceability from question to conclusion. Two practitioners can both claim fidelity and produce incompatible work, with no specification against which to adjudicate the difference.

The compliance artifact is a requirement set for an inquiry: the question as constituted, the stakeholders who may change it, the assumptions under which the analysis holds, the acceptance test for each load-bearing claim, and a change record when an objective changes mid-inquiry. CTP celebrates revisability in §4.7 but provides no impact analysis for such change, so downstream conclusions silently inherit superseded premises. It also has no stakeholder model for inquiry itself: who may change the question, who must be consulted, whose requirements the analysis must satisfy. Pluralism without requirements discipline risks unaccountable discretion, in which any selection of operations can be rationalized after the fact.

## 2. Philosophical and methodological basis

Requirements engineering makes intent inspectable. A requirement, properly formed, states a needed property, its source, its rationale, and how satisfaction will be verified, under stated assumptions about the environment. Viewpoint methods treat inconsistency between stakeholders as data. Change is expected and therefore traced.

Its limits bound the criticism. Elicitation assumes stakeholders can articulate needs, which design research shows is often false. Specification can freeze a contested objective into apparent technical neutrality. Completeness is unattainable in open environments, and quality attributes such as fairness resist the verifiability demanded of functional requirements and are consequently underweighted.

## 3. Affected constitutive parameters

The criticism bears on [P-O4 Provisional closure and reopening conditions](12-6-constitutive-parameter-analysis.html#p-o4-provisional-closure-and-reopening-conditions), because reopening without impact analysis does not identify affected conclusions; on [P-O6 Working forms and records](12-6-constitutive-parameter-analysis.html#p-o6-working-forms-and-records), because no inquiry-requirements form exists; on [P-E2 Adjudication of rival claims](12-6-constitutive-parameter-analysis.html#p-e2-adjudication-of-rival-claims), because fidelity disputes have no specification to adjudicate against; on [P-F6 Warrant-centered epistemology](12-6-constitutive-parameter-analysis.html#p-f6-warrant-centered-epistemology), because warrant is not stated as an acceptance test; and on [P-A3 The intellectual operation as unit of analysis](12-6-constitutive-parameter-analysis.html#p-a3-the-intellectual-operation-as-unit-of-analysis), because operations lack the input and output conditions a unit of analysis should carry.

Implicated components include [2.1 Problematization](2-1-problematization.html#21-problematization), [2.6 Question classification and analytical purpose](2-6-question-classification-and-analytical-purpose.html#26-question-classification-and-analytical-purpose), [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html#47-formation-and-revision-of-objectives), and [1.7 Epistemic warrant](1-7-epistemic-warrant.html#17-epistemic-warrant).

## 4. Classification of the criticism

**Genuine deficiency, with an incompatibility at the limit.** Missing acceptance criteria, stakeholder and change authority, and objective-change impact analysis are demonstrable gaps. The incompatibility appears where a contract baseline must not change while CTP keeps objectives revisable; that conflict is real and should be managed explicitly, not dissolved by vocabulary.

## 5. The strongest defensible response

CTP can reply that a verifiable requirement is one disciplined form of a well-constituted objective, not the only form. Some inquiry questions are exploratory, and forcing acceptance criteria in advance would smuggle in a preferred solution, which §2.0 warns against. CTP also asks whose objectives these are and how they were formed, which requirements practice brackets after stakeholder identification. Viewpoint inconsistency is already treated as data in CTP's pluralism.

Revision is therefore selective: require acceptance tests where a claim is load-bearing and checkable, record assumptions and change authority always, and mark exploratory objectives as hypotheses rather than pretending they are requirements. Retention of unstructured discretion is not defended.

## 6. Limits of the response

Exploratory purpose does not excuse untraced change. Even an open inquiry can record that its objective changed, when, by whose decision, and which conclusions must be re-examined. Without that record, revisability, a central CTP commitment, becomes indistinguishable from drift. Nor does asking whose objectives they are settle who may change them during an inquiry, which is a practical authority question with consequences for affected parties.

The response also leaves fidelity unverifiable. If no operation states what would count as having performed it badly, §8.9 validation has nothing to verify against, as [adjudication of systems engineering](adjudication-systems-engineering.html) also finds.

## 7. Alternative configurations

First, **inquiry-requirements form**: question, stakeholders, change authority, assumptions, acceptance tests for load-bearing claims, and objective-change impact fields, under [Architecture A: Incremental refinement](12-7-alternative-methodological-architectures.html#architecture-a-incremental-refinement). Second, **operation contracts**: each operation states inputs, outputs, and a failure condition, a component-level change under [Architecture B: Component substitution](12-7-alternative-methodological-architectures.html#architecture-b-component-substitution) where a contract replaces a purely discursive description. Third, **conditional stabilization**: stabilize what is contractual, hazardous, or expensive to reverse; keep the rest as prioritized, testable hypotheses, as the Section 11 interoperability analysis proposes.

The third governs when the first two apply, so specification discipline does not become specification bias.

## 8. Wider architectural implications

Operation contracts would make the architecture checkable in ways [adjudication of model-based systems engineering](adjudication-model-based-systems-engineering.html) demands, and would expose operations whose outputs no downstream component consumes. They would also raise the cost of authoring and maintaining 143 operations, bearing on methodological economy. A stakeholder model for inquiry connects CTP to its own power critique: affected parties who are not customers acquire a named place in the record, or their absence becomes visible.

The danger is freezing. A requirements form completed at the start and never revised would reproduce the pathology requirements engineering itself warns against.

## 9. Evidential and argumentative requirements

Evidence required: inquiries conducted with the proposed form, examined for whether objective changes were caught, whether acceptance tests discriminated between rival conclusions, and whether two practitioners' fidelity claims became adjudicable. Counter-evidence would include forms that merely restated the question in requirement language, or acceptance tests written after conclusions were reached. Argumentatively, proponents must state which claim types admit acceptance tests and which do not, rather than imposing verifiability where the subject matter refuses it.

## 10. Provisional disposition

**Refine, and extend.** Provisionally record [CR-11.7.4](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-4) as a proposal for an inquiry-requirements and objective-change impact form, with operation contracts piloted on load-bearing components, under conditional stabilization. This is proposed for authorial review, not approved or implemented.

## References

- ISO/IEC/IEEE 29148. *Systems and Software Engineering — Life Cycle Processes — Requirements Engineering*.
- Jackson, M. *Problem Frames: Analysing and Structuring Software Development Problems*. Addison-Wesley, 2001.
- van Lamsweerde, A. *Requirements Engineering: From System Goals to UML Models to Software Specifications*. Wiley, 2009.
- Nuseibeh, B., and Easterbrook, S. "Requirements Engineering: A Roadmap." *Proceedings of the Conference on the Future of Software Engineering*, 2000.
- Sommerville, I., and Sawyer, P. *Requirements Engineering: A Good Practice Guide*. Wiley, 1997.
- Hull, E., Jackson, K., and Dick, J. *Requirements Engineering*. Springer.
