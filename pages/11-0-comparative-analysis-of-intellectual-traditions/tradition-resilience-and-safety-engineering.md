---
title: "11.7.6 Resilience and safety engineering"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-resilience-and-safety-engineering.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.7.6 Resilience and safety engineering

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

Resilience and safety engineering is a methodological framework and research tradition concerned with how complex systems avoid, withstand, and recover from harm. It spans classical safety engineering, which analyzes component [failure](f-glossary-index.html#glossary-failure), and resilience engineering, which studies how systems succeed under variability. It is neither a single discipline nor a philosophy; it is a family of methods united by the question of what makes outcomes safe.

## Identification and historical constitution

Classical safety engineering formed in aviation, nuclear power, and chemical processing, where fault-tree and failure-modes analysis decomposed accidents into component failures. Disasters — Three Mile Island, Bhopal, Challenger, Chernobyl — showing organizational contributions beyond component failure drove successive reformulations. Charles Perrow's normal accident theory (1984) argued that tightly coupled, interactively complex systems produce accidents systemically. James Reason's organizational accident model shifted attention to latent conditions and defenses. Nancy Leveson's STAMP treated safety as a control problem, not a reliability problem. Resilience engineering, articulated by Hollnagel, Woods, and Leveson (2006), asked the complementary question: why do things usually go right, and what capacities — anticipating, monitoring, responding, learning — sustain that? High-reliability organization research studied carriers and control rooms that operate nearly error-free. The originating problem was that reliability of parts did not sum to [safety](s-glossary-index.html#glossary-safety) of wholes.

## Philosophical constitution

Ontologically, the tradition treats safety as an emergent system property arising from interactions, constraints, and organizational conditions — not a component attribute. Epistemologically it is fallibilist and retrospective-prospective: accident investigation reconstructs how local rationality produced global harm, and hazard analysis projects how it might. Its axiology is explicit: preventing harm outranks efficiency, and trade-offs against safety must be visible rather than absorbed silently. Causality is systemic and often non-linear; linear chain-of-events models are treated as a special, sometimes misleading case. Agency is distributed across designers, operators, managers, and regulators, with a characteristic refusal to locate cause in the last human to touch the system — "human error" is treated as a symptom to be explained, not an explanation.

## Functional and technical architecture

Primary functions are hazard identification, risk assessment, design of defenses and constraints, safety assurance, and organizational learning from incidents and normal work. Units of analysis are hazards, control structures, defenses, work processes, and the organization that maintains them. Characteristic reasoning is scenario-based and constraint-based: what losses must be prevented, what control actions could cause or fail to prevent them, what feedback is missing. Methods include fault-tree analysis, failure modes and effects analysis, hazard and operability studies, STPA (system-theoretic process analysis), functional resonance analysis, and incident investigation. Inputs are system descriptions, operational data, and incident history; outputs are safety requirements, design constraints, and assurance cases. It applies wherever harm is possible and coupling is high; its methods are disproportionate where failure is cheap and reversible.

## Actuality and possibility

The tradition's modal discipline is its core: it reasons about possible losses that have not occurred and must not, using hazard analysis to make counterfactuals concrete enough to design against. Actuality is studied in two registers — accidents, which reveal latent structure, and normal operations, where adaptations keep the system inside safe boundaries. [Robustness](r-glossary-index.html#glossary-robustness) and [resilience](r-glossary-index.html#glossary-resilience) differ here: robustness withstands specified disturbances, resilience adapts to unspecified ones. [Feasibility](f-glossary-index.html#glossary-feasibility) is moral as well as technical — a design that is safe only if operators never err is not feasible in the relevant sense. Transformation takes the form of redesigned constraints, feedback, and organizational conditions rather than exhortation.

## Totality and particularity

Safety is the clearest case in engineering where totality dominates: individually reliable components interact to produce unsafe states, and individually "erroneous" operator actions are locally rational adaptations. The tradition therefore analyzes control structures and organizational levels, from regulators to front-line work, tracing how decisions at one level constrain options at another. Particularity remains essential — specific hazards, specific scenarios, specific defenses — because generic commitment to safety prevents nothing. Reductionism appears as component-reliability arithmetic presented as system safety; empty holism appears as safety culture invoked without mechanisms. Mediation between levels is performed by constraints, feedback channels, and reporting systems whose degradation is itself a hazard.

## Critical evaluation

The tradition's achievement is a mature, evidence-based account of how complex systems fail and succeed, which has changed design and regulation in aviation, healthcare, and process industries. Limitations persist. Quantitative risk assessment can manufacture precision from invented probabilities. Safety management systems can become auditable paperwork decoupled from work. Resilience language is sometimes adopted rhetorically by organizations unwilling to fund slack, staffing, or maintenance — the material conditions resilience requires. It also struggles with slow, distributed harms lacking a discrete accident to investigate. Overextension occurs when resilience is demanded of individuals and communities as a substitute for removing hazards: adaptation praised where prevention was owed.

## Mapping to the CTPBOK

Affinity is strongest with [4.3 Contradiction, constraint, and failure analysis](4-3-contradiction-constraint-and-failure-analysis.html#43-contradiction-constraint-and-failure-analysis), [3.5 Relational and systemic thinking](3-5-relational-and-systemic-thinking.html#35-relational-and-systemic-thinking), and [6.5 Feasibility, viability, and robustness reasoning](6-5-feasibility-viability-and-robustness-reasoning.html#65-feasibility-viability-and-robustness-reasoning). CTP's [6.9 Uncertainty, ignorance and adaptive judgment](6-9-uncertainty-ignorance-and-adaptive-judgment.html#69-uncertainty-ignorance-and-adaptive-judgment) parallels resilience capacities without operationalizing them. These are affinities and partial equivalences; no direct influence on CTP's formulation is documented. Complementarity is substantial in both directions: the tradition supplies CTP with methods for failure analysis that CTP names generically, while CTP's [4.4 Power and dependency critique](4-4-power-and-dependency-critique.html#44-power-and-dependency-critique) asks who bears risk and who decides acceptable loss — questions safety cases often settle by regulatory default. [6.7 Distributional and consequence analysis](6-7-distributional-and-consequence-analysis.html#67-distributional-and-consequence-analysis) likewise extends safety reasoning to the distribution of harm. Tension appears where assurance demands closure and CTP insists on provisional, reopenable judgment.

## Methodological interoperability

It integrates with [systems engineering](tradition-systems-engineering.html) by supplying safety requirements and constraints, with [requirements engineering](tradition-requirements-engineering.html) by deriving requirements stakeholders do not volunteer, and with [model-based systems engineering](tradition-model-based-systems-engineering.html) when control structures are modeled explicitly. It draws on [socio-technical systems theory](tradition-socio-technical-systems-theory.html) and [complexity science](tradition-complexity-science-and-complex-adaptive-systems.html) for its systemic ontology, and on [ecological and resilience thought](tradition-ecological-and-resilience-thought.html), from which it borrowed and adapted the resilience concept — a documented conceptual transfer, though the engineering usage differs from the ecological original. It conflicts with [lean production and quality management](tradition-lean-production-and-quality-management.html) where efficiency programs remove the slack resilience depends on. Combination is warranted wherever harm, coupling, and adaptation coexist; safety analysis should remain independent enough to veto, not merely advise, design and schedule decisions.

## Worked example

Consider a hospital introducing automated medication dispensing. Classical analysis checks cabinet reliability; STPA instead models the control structure — prescribers, pharmacists, nurses, software, cabinet — and finds unsafe control actions: overrides without feedback, alerts suppressed under workload, inventory data drifting from reality. Resilience analysis observes how nurses actually keep medication safe during shortages and designs to support those adaptations rather than prohibit them. The combined inquiry reveals organizational hazards a component view misses. It may still overlook who bears residual risk — night-shift staff, patients without advocates — which CTP's distributional analysis and [4.5 Ideological and normative critique](4-5-ideological-and-normative-critique.html#45-ideological-and-normative-critique) would raise. Integration improves inquiry when technical control, adaptive work, and distribution of harm are analyzed together.

## Reciprocal critique of Critical Technical Pluralism

This tradition asks CTP where its own failure analysis is. CTP has no hazard analysis for inquiry: no account of how pluralist analysis itself produces harm — through delay when decision is urgent, through false equivalence between warranted and unwarranted claims, through analysis that legitimates a predetermined outcome. It specifies no defenses, no monitoring of its own drift, no incident learning from inquiries that went wrong. Its robustness reasoning is generic where safety engineering is specific about constraints and feedback. The tradition also challenges CTP's treatment of error: CTP's fallibilism is epistemic, but it lacks the organizational theory of how errors are produced by conditions and therefore how inquiry environments should be designed. A meta-methodology without its own safety case has not applied failure analysis reflexively.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.7.6 Adjudication: Resilience and safety engineering](adjudication-resilience-and-safety-engineering.html), with its register entry [CR-11.7.6](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-6).

## References

- Perrow, C. *Normal Accidents: Living with High-Risk Technologies*. Basic Books, 1984.
- Reason, J. *Human Error*. Cambridge University Press, 1990.
- Leveson, N. G. *Engineering a Safer World: Systems Thinking Applied to Safety*. MIT Press, 2011.
- Hollnagel, E., Woods, D. D., and Leveson, N., eds. *Resilience Engineering: Concepts and Precepts*. Ashgate, 2006.
- Hollnagel, E. *Safety-I and Safety-II: The Past and Future of Safety Management*. Ashgate, 2014.
- Weick, K. E., and Sutcliffe, K. M. *Managing the Unexpected*. Jossey-Bass.
