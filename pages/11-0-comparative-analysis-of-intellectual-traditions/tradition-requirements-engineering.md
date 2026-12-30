---
title: "11.7.4 Requirements engineering"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-requirements-engineering.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.7.4 Requirements engineering

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

Requirements engineering is a methodological framework and technical practice, within software and [systems engineering](tradition-systems-engineering.html), concerned with discovering, specifying, validating, and managing what a system must do and the qualities it must exhibit. It is not a theory of needs; it is the discipline of turning contested, incomplete statements of intent into commitments precise enough to build and test against.

## Identification and historical constitution

The practice formed as systems began failing from misunderstood purposes, not faulty construction. Early software engineering conferences in the late 1960s named a "software crisis" in which projects overran because what was wanted had never been established. Structured analysis methods in the 1970s and 1980s formalized specification; goal-oriented approaches (notably the KAOS work of van Lamsweerde) modeled requirements as goals refined into assignable responsibilities; scenario- and viewpoint-based methods (Nuseibeh; Sutcliffe) addressed stakeholder plurality. Standards such as ISO/IEC/IEEE 29148 codify requirement qualities: necessary, unambiguous, verifiable, traceable. Agile methods later contested upfront stabilization, relocating the practice into backlogs, user stories, and acceptance criteria. Its originating problem was error cost: a misunderstood need found after construction costs far more than one caught in specification.

## Philosophical constitution

Ontologically, a [requirement](r-glossary-index.html#glossary-requirement) is a normative statement about a future system in its environment, not a description of the world; confusing the two is the discipline's cardinal error. Epistemologically it is fallibilist and adversarial: requirements are hypotheses about stakeholder intent and environmental behavior, to be validated with stakeholders and falsified by prototypes and tests. Its axiology privileges correctness of intent, verifiability, and managed change; whose intent counts is settled by stakeholder identification, which is a political act the method can expose but not perform. Causality enters through environment assumptions — Jackson's machine–environment distinction: requirements constrain the environment, specifications the machine; confusing them produces unbuildable systems. Agency is assigned explicitly: every requirement should have an owner who can change it and a party responsible for satisfying it.

## Functional and technical architecture

Primary functions are elicitation, analysis and negotiation, specification, validation, and management of change. Units of analysis are individual requirements, goals, scenarios, viewpoints, and the environment assumptions each depends on. Characteristic reasoning is refinement and conflict detection: goals decompose until assignable, viewpoints are compared for inconsistency, and every requirement is checked for verifiability — could a test, inspection, or analysis decide whether it holds? Tools include use cases, goal models, formal specification languages, [traceability](t-glossary-index.html#glossary-traceability) matrices linking need to design to test, and change-impact analysis. Inputs are stakeholder statements, regulations, and domain knowledge; outputs are baselined, prioritized requirement sets with acceptance criteria. It applies wherever intent must survive handoffs; heavyweight forms are disproportionate where one team can hold intent in conversation.

## Actuality and possibility

Requirements engineering works the seam between actuality and possibility: it describes a system that does not exist, in an environment that does, and must state which environmental facts it relies on. Possibility is constrained by [feasibility](f-glossary-index.html#glossary-feasibility) and by the requirement that statements be satisfiable jointly — an inconsistent set describes no possible system. Counterfactual reasoning appears in scenario analysis and in "what if this assumption fails" reviews. Historical contingency is managed through baselines: a requirement set is a dated agreement, and change must be priced and traced. Transformation is specified before it is performed — its power, and its exposure when the future refuses the specification.

## Totality and particularity

A requirement set is a totality whose properties — consistency, completeness relative to goals, freedom from conflict — are not properties of individual statements. The discipline therefore works at two levels: the particular requirement, judged for clarity and verifiability, and the set, judged for coverage and coherence. [Emergence](e-glossary-index.html#glossary-emergence) appears as interaction effects between requirements (security against usability, performance against cost) that no single statement announces. Reductionism here takes the form of atomized requirement lists with no goal structure, in which every item is satisfied and the purpose is missed; holism without particulars takes the form of vision statements nothing can be tested against. Goal refinement and traceability are its mediating mechanisms between levels.

## Critical evaluation

The discipline's genuine achievement is making intent inspectable: explicit assumptions, verifiable statements, and traced change prevent a large class of expensive misunderstandings. Its limitations are equally clear. Elicitation techniques assume stakeholders can articulate needs, which design research shows is often false. Specification can freeze a contested objective into apparent technical neutrality. Completeness is unattainable in open environments, yet process rhetoric sometimes claims it. Quality attributes — safety, fairness, maintainability — resist the verifiability demanded of functional requirements and are consequently underweighted. Overextension occurs when requirements methods are applied to policy or organizational change as if legitimacy were a specification problem. Unresolved: requirements for learned behavior, where the system must satisfy properties no one can enumerate as input–output pairs.

## Mapping to the CTPBOK

The closest CTP components are [2.1 Problematization](2-1-problematization.html#21-problematization), [2.6 Question classification and analytical purpose](2-6-question-classification-and-analytical-purpose.html#26-question-classification-and-analytical-purpose), and [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html#47-formation-and-revision-of-objectives): all concern constituting what is being asked before answering. The relationship is functional equivalence in part — a verifiable requirement is one disciplined form of a well-constituted objective — and complementarity in part, since CTP asks whose objectives these are and how they were formed, which requirements practice brackets after stakeholder identification. No direct line of influence on CTP's formulation is documented, and none should be claimed. CTP's [1.7 Epistemic warrant](1-7-epistemic-warrant.html#17-epistemic-warrant) parallels verifiability: both demand that a claim state what would count for or against it. Incompatibility arises where CTP keeps objectives revisable and a contract baseline must not.

## Methodological interoperability

Requirements engineering is the front end of [systems engineering](tradition-systems-engineering.html) and the input discipline of [model-based systems engineering](tradition-model-based-systems-engineering.html), whose models are only as good as the requirements they allocate. It needs [human-centered design](tradition-human-centered-design-and-design-thinking.html) upstream, where needs are discovered in practice rather than elicited in interviews, and [resilience and safety engineering](tradition-resilience-and-safety-engineering.html) to supply hazard-derived requirements that stakeholders rarely volunteer. It conflicts with agile [software engineering](tradition-software-engineering-and-agile-methods.html) over stabilization, a conflict best resolved conditionally: stabilize what is contractual, hazardous, or expensive to reverse; keep the rest as prioritized, testable hypotheses. Viewpoint methods interoperate with CTP's pluralism, treating inconsistency between views as data, not noise.

## Worked example

Consider specifying a medication-dispensing system for a hospital. Requirements engineering elicits from pharmacy, nursing, and regulators; distinguishes environment assumptions (prescriptions are entered correctly) from machine obligations (the cabinet releases only verified orders); derives safety requirements from hazard analysis rather than user requests; and makes each requirement verifiable, with traceability from hazard to requirement to test. It reveals conflicts — override access for emergencies against controlled-substance security — while they are still negotiable. It may overlook workarounds nurses will invent under time pressure, which observational [human-centered design](tradition-human-centered-design-and-design-thinking.html) would catch, and whether the hospital's staffing model makes the specified workflow impossible, which CTP's [3.4 Material thinking](3-4-material-thinking.html#34-material-thinking) and [7.2 Capability and enabling-condition analysis](7-2-capability-and-enabling-condition-analysis.html#72-capability-and-enabling-condition-analysis) would press. Integration improves inquiry when specified intent and actual practice are checked against each other continuously.

## Reciprocal critique of Critical Technical Pluralism

Requirements engineering asks CTP an uncomfortable question: what, exactly, is required of an inquiry, and how would anyone verify that a CTP-guided analysis satisfied it? CTP's operations are stated as intellectual moves without acceptance criteria, environment assumptions, or traceability from question to conclusion; two practitioners can both claim fidelity and produce incompatible work, with no specification against which to adjudicate. The discipline also exposes CTP's missing change management for objectives: CTP celebrates revisability but provides no impact analysis when an objective changes mid-inquiry, so downstream conclusions silently inherit superseded premises. And it notes that CTP has no stakeholder model for inquiry itself — who may change the question, who must be consulted, whose requirements the analysis must satisfy. Pluralism without requirements discipline risks unaccountable discretion.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.7.4 Adjudication: Requirements engineering](adjudication-requirements-engineering.html), with its register entry [CR-11.7.4](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-4).

## References

- ISO/IEC/IEEE 29148. *Systems and Software Engineering — Life Cycle Processes — Requirements Engineering*.
- Jackson, M. *Problem Frames: Analysing and Structuring Software Development Problems*. Addison-Wesley, 2001.
- van Lamsweerde, A. *Requirements Engineering: From System Goals to UML Models to Software Specifications*. Wiley, 2009.
- Nuseibeh, B., and Easterbrook, S. "Requirements Engineering: A Roadmap." *Proceedings of the Conference on the Future of Software Engineering*, 2000.
- Sommerville, I., and Sawyer, P. *Requirements Engineering: A Good Practice Guide*. Wiley, 1997.
- Hull, E., Jackson, K., and Dick, J. *Requirements Engineering*. Springer.
