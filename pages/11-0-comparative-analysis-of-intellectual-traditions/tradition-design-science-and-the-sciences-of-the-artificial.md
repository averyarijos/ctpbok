---
title: "11.7.2 Design science and the sciences of the artificial"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-design-science-and-the-sciences-of-the-artificial.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.7.2 Design science and the sciences of the artificial

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

Design science is a research paradigm and methodological framework concerned with knowledge about designed artifacts — things made to serve purposes — as distinct from knowledge about natural phenomena. It is neither a professional discipline like [systems engineering](tradition-systems-engineering.html) nor a single technique; it is a claim about what kind of knowledge design produces and how that knowledge is warranted.

## Identification and historical constitution

Herbert Simon's *The Sciences of the Artificial* (1969) gave the tradition its founding statement: the artificial is contingent on goals and environment, and [design](d-glossary-index.html#glossary-design) is the transformation of existing situations into preferred ones. Simon wrote from a context of operations research, artificial intelligence, and management science at Carnegie Mellon, where computation suggested that design itself could be studied scientifically. A second, largely independent branch formed in information systems research, where Hevner, March, Park, and Ram (2004) codified design science research as building and evaluating artifacts — constructs, [models](m-glossary-index.html#glossary-model), methods, and instantiations — to solve organizational problems. Engineering design research (Pahl and Beitz; Cross) forms a third branch, studying design processes empirically. The problem addressed was a status problem as much as a method problem: design knowledge was treated as mere application of science, leaving its own epistemology unexamined.

## Philosophical constitution

Ontologically, the tradition distinguishes natural from artificial: artifacts have functions, and their form is explained by purpose and environment jointly, not by laws alone. Epistemologically it is pragmatic and fallibilist — an artifact embodies a conjecture that a configuration will achieve goals under conditions, and evaluation tests that conjecture. Knowledge claims are therefore conditional: this design works for these purposes in these environments. Axiologically, improvement is relative to stated goals, which makes goal criticism external to the paradigm's core — a limitation its critics press. Causality is teleological in explanation (why this form? because it serves this function) while remaining mechanistic in operation. Agency belongs to the designer as boundedly rational satisficer, in Simon's account, searching a problem space with limited information rather than optimizing.

## Functional and technical architecture

The primary function is to produce and warrant prescriptive knowledge: design principles stating that, for a class of problems, a class of solutions with certain features tends to achieve certain outcomes. Units of analysis are the artifact, its problem context, and the design process. Characteristic reasoning is iterative build–evaluate cycles: problem identification, objective definition, design and development, demonstration, evaluation, and communication, in the process model of Peffers and colleagues. Methods include [prototyping](p-glossary-index.html#glossary-prototype), simulation, case study, experiment, and formal analysis. Inputs are problem knowledge and existing theory; outputs are artifacts plus generalized design knowledge. The paradigm applies where a problem is ill-structured enough that no off-the-shelf solution exists, yet concrete enough that an artifact can be evaluated against criteria.

## Actuality and possibility

Design science is constitutively oriented to possibility: the artifact is a proposed configuration whose existence is the argument. Actuality enters twice — as the unsatisfactory existing situation and as the evaluated performance of the built artifact. Its modal discipline is [feasibility](f-glossary-index.html#glossary-feasibility) under constraint: Simon's inner environment (the artifact's structure) and outer environment (conditions of use) must be jointly satisfiable. Counterfactuals are embodied rather than merely imagined; a [prototype](p-glossary-index.html#glossary-prototype) is a materialized alternative whose failures are informative. Transformation is the point: preferred situations are to be brought about, and knowledge accumulates across successive artifacts.

## Totality and particularity

An artifact is a particular configuration that must function as a totality in its environment: interface behavior, not component elegance, decides success. Design science handles this through decomposition into subproblems (Simon's near-decomposability) while insisting that evaluation occur at the level of the whole artifact in context. Generalization moves from particular artifact to design principles for a class, a form of abstraction that risks stripping the contextual conditions that made the artifact work. Its best work states scope conditions explicitly; its weakest generalizes from a single instantiation to universal prescription.

## Critical evaluation

The tradition's achievement is to legitimate design as knowledge production and to demand evaluation rather than mere construction. Its weaknesses are well documented. Evaluation is often perfunctory — a demonstration that the artifact runs, not evidence it improves outcomes. Design principles are frequently stated so abstractly that they cannot fail. The information-systems branch can reduce "problems" to whatever an artifact can be built for, a solutionism its critics identify. Simon's framing, for its part, underplays power: whose preferred situation, decided by whom, at whose expense? Internal diversity matters here: engineering design research is more empirical and less prescriptive than the information-systems paradigm, and conflating them produces false coherence.

## Mapping to the CTPBOK

Affinity is closest with [5.5 Architectural and design thinking](5-5-architectural-and-design-thinking.html#55-architectural-and-design-thinking) and [5.1 Possibilistic thinking](5-1-possibilistic-thinking.html#51-possibilistic-thinking): CTP's possibility domain, like design science, treats alternatives as configurations to be constructed and tested rather than merely listed. [7.5 Experimental design and iterative learning](7-5-experimental-design-and-iterative-learning.html#75-experimental-design-and-iterative-learning) is functionally equivalent to the build–evaluate cycle. These are affinities and equivalences, not documented lines of influence. Complementarity: design science gives CTP a warranted form for prescriptive claims — conditional design principles with scope conditions — which CTP's judgment components ([6.2 Comparative and contextual judgment](6-2-comparative-and-contextual-judgment.html#62-comparative-and-contextual-judgment)) do not themselves supply. CTP reciprocates with [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html#47-formation-and-revision-of-objectives), interrogating the goals design science takes as given. Tension arises where design science seeks generalizable principles and CTP emphasizes contextual particularity.

## Methodological interoperability

Design science combines naturally with [systems engineering](tradition-systems-engineering.html) (artifact realization at scale), [human-centered design](tradition-human-centered-design-and-design-thinking.html) (problem framing from use), and [mathematical modeling and simulation](tradition-mathematical-modeling-and-simulation.html) (evaluation before construction). It conflicts with purely interpretive traditions when it treats meanings as design variables, and with critical traditions when improvement is defined by a sponsor. Combination is warranted when both a buildable intervention and a contestable objective are present: critical inquiry sets and revises goals, design science warrants means. Keeping them distinct is warranted when the research question is explanatory rather than prescriptive; forcing an artifact onto an explanatory question distorts both.

## Worked example

Consider designing a decision-support artifact for hospital bed management. Design science frames the problem (boarding delays), states objectives (reduce waiting without increasing unsafe discharge), builds a prototype allocation dashboard embodying principles from queueing and visualization research, and evaluates it in simulation and pilot wards. It reveals whether the artifact changes decisions and outcomes, and yields a candidate design principle about presenting uncertainty to bed managers. It may overlook how the dashboard redistributes authority between nurses and administrators — visible to [socio-technical systems theory](tradition-socio-technical-systems-theory.html) — and whether "throughput" is the right objective, which CTP's [4.5 Ideological and normative critique](4-5-ideological-and-normative-critique.html#45-ideological-and-normative-critique) would contest. Coordinated inquiry evaluates the artifact and its objective together.

## Reciprocal critique of Critical Technical Pluralism

Design science presses CTP on the status of its own artifact. The CTPBOK is itself a designed artifact — a reference architecture meant to improve inquiry — yet CTP rarely evaluates it as one: no stated design principles with scope conditions, no evaluation criteria fixed in advance, no comparison against rival artifacts such as existing bodies of knowledge. Its claims to improve thinking remain, by design-science standards, unevaluated conjectures. The tradition also exposes a missing operation: CTP analyzes possibility extensively but has no disciplined procedure for embodying an alternative in a testable artifact and learning from its failure, beyond the general language of [7.4 Experimental, adaptive, and reproductive thinking](7-4-experimental-adaptive-and-reproductive-thinking.html#74-experimental-adaptive-and-reproductive-thinking). A meta-methodology that cannot specify how its own usefulness would be demonstrated has a warrant gap at its center.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.7.2 Adjudication: Design science and the sciences of the artificial](adjudication-design-science-and-the-sciences-of-the-artificial.html), with its register entry [CR-11.7.2](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-2).

## References

- Simon, H. A. *The Sciences of the Artificial*. MIT Press, 1969.
- Hevner, A. R., March, S. T., Park, J., and Ram, S. "Design Science in Information Systems Research." *MIS Quarterly*, 2004.
- March, S. T., and Smith, G. F. "Design and Natural Science Research on Information Technology." *Decision Support Systems*, 1995.
- Peffers, K., Tuunanen, T., Rothenberger, M. A., and Chatterjee, S. "A Design Science Research Methodology for Information Systems Research." *Journal of Management Information Systems*, 2007.
- Cross, N. *Designerly Ways of Knowing*. Springer, 2006.
- Gregor, S., and Hevner, A. R. "Positioning and Presenting Design Science Research for Maximum Impact." *MIS Quarterly*, 2013.
