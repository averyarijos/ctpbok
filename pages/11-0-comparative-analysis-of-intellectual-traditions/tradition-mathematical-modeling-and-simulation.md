---
title: "11.9.6 Mathematical modeling and simulation"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-mathematical-modeling-and-simulation.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.9.6 Mathematical modeling and simulation

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.9 Decision and mathematical traditions](11-9-decision-and-mathematical-traditions.html)

Mathematical modeling is a technical method, and [simulation](s-glossary-index.html#glossary-simulation) its computational branch: the construction of a formal structure whose behavior is studied as a surrogate for a target system. It is not a theory of anything in particular, which is its power and its danger — the same apparatus models epidemics, economies, climates, and traffic. Claims made with models come in kinds that must be distinguished: prediction, explanation, exploration of possibility, and decision support. Much public confusion, and some professional misconduct, consists in presenting an exploratory model as a prediction.

## Identification and historical constitution

Modeling is as old as applied mathematics — Newtonian mechanics is a model of motion — but the modern tradition formed with twentieth-century computing. Wartime and postwar work produced Monte Carlo methods at Los Alamos, [system dynamics](s-glossary-index.html#glossary-system-dynamics) under Jay Forrester at MIT in the 1950s and 1960s, weather and climate modeling, and operations-research optimization. Agent-based modeling grew from cellular automata and complexity research in the 1980s and 1990s; discrete-event simulation became standard in manufacturing and logistics. The problems addressed are those where direct experiment is impossible, unethical, too slow, or too expensive — which is to say, most consequential systems.

## Philosophical constitution

A [model](m-glossary-index.html#glossary-model) is an [abstraction](a-glossary-index.html#glossary-abstraction) with an intended resemblance, and the tradition's philosophy concerns what that resemblance licenses. Realists treat successful models as capturing real mechanisms; instrumentalists treat them as prediction devices; the more careful middle position, associated with work on models as mediators, holds that models are autonomous objects whose relation to targets must be argued case by case. Epistemically, simulation produces a distinctive kind of evidence — behavior of the model, not of the world — whose transfer depends on [verification](v-glossary-index.html#glossary-verification) (the code implements the intended mathematics), [validation](v-glossary-index.html#glossary-validation) (the mathematics adequately represents the target for the purpose), and uncertainty quantification. Normative commitments hide in boundary choices: what is inside the model, what is exogenous, whose behavior is represented as optimizing and whose as fixed. Agency is whatever the equations or agent rules say it is, which makes modeling a site where theories of agency are enacted rather than debated.

## Functional and technical architecture

The primary functions are to explore consequences of assumptions faster than reality permits, to identify which parameters and structures drive outcomes, and to test interventions in silico before imposing them in fact. Units of analysis vary by paradigm: stocks and flows in system dynamics, agents and rules in agent-based models, states and transitions in discrete-event models, fields and grids in continuum models. The working cycle is formulation, parameterization, verification, calibration, validation against held-out behavior, sensitivity and uncertainty analysis, and scenario exploration. Inputs are structural assumptions and data; outputs are trajectories, distributions, and — at best — statements of the form: under these assumptions, this behavior follows, and here is how it changes when assumptions vary.

## Actuality and possibility

This tradition is, more than any other in the field, a machinery of possibility: a model defines a possibility space and lets the analyst traverse it. Counterfactuals are native — rerun with one intervention changed. The discipline lies in classifying what kind of possibility has been shown: logical coherence of a scenario, technical realizability, material feasibility, and historical reachability are different claims, and a simulation establishes at most the first two without further argument. Parameter uncertainty and structural uncertainty mark the difference between not knowing a value and not knowing the form of the system; mature practice reports both and resists collapsing the second into the first because it is easier to compute.

## Totality and particularity

Modeling paradigms take opposed positions on parts and wholes, which is why the tradition is internally instructive. System dynamics and continuum models are holistic: behavior emerges from aggregate structure, and individuals are dissolved into rates. Agent-based models are particularist in construction and emergentist in result: macro patterns arise from local rules no agent intends. Both can mislead in characteristic ways — aggregate models hide heterogeneity that matters, agent models manufacture emergence from arbitrary micro-rules.

## Critical evaluation

The strengths are unique: models make assumptions executable, expose inconsistency, quantify sensitivity, and allow dangerous experiments safely. Climate modeling, epidemic modeling, and engineering simulation have earned genuine predictive credit within stated uncertainty. The failures are equally instructive. Financial risk models before 2008 encoded the stability they were meant to test; pandemic and economic models are routinely read as forecasts when they are conditional scenarios; calibration to past data is mistaken for validation; and model complexity can exceed any possibility of checking, producing what critics call uncertainty laundering — precise outputs from unexamined inputs. The deepest limitation is constitutive: a model can only surprise within its structure. What was left out — a feedback, an actor, a regime change — cannot appear, so the most consequential errors are invisible from inside the exercise.

## Mapping to the CTPBOK

The affinity is direct and extensive: [2.8 Representation and modeling](2-8-representation-and-modeling.html) and [2.7 Construction and transfer of abstractions](2-7-construction-and-transfer-of-abstractions.html) state in general terms what modeling practice enacts, including the requirement to say what an abstraction retains, excludes, and can support. [5.3 Parametric and configurational thinking](5-3-parametric-and-configurational-thinking.html) is the qualitative counterpart of parameter and scenario exploration, and [5.6 Modal differentiation and possibility frontier](5-6-modal-differentiation-and-possibility-frontier.html) supplies the classification of possibilities that modeling claims often blur. [3.3 Technical and mechanism-oriented thinking](3-3-technical-and-mechanism-oriented-thinking.html) and [3.5 Relational and systemic thinking](3-5-relational-and-systemic-thinking.html) describe the two great modeling paradigms. The relation is best characterized as functional equivalence at the level of operation, with CTP adding the boundary critique — [2.3 Boundary determination](2-3-boundary-determination.html), [4.2 Constitutive and parametric critique](4-2-constitutive-and-parametric-critique.html) — that modeling practice needs and does not always perform.

## Methodological interoperability

Modeling combines with [statistical inference and measurement theory](tradition-statistical-inference-and-measurement-theory.html) for calibration and uncertainty quantification; with [complexity science](tradition-complexity-science-and-complex-adaptive-systems.html) and [general systems theory](tradition-general-systems-theory.html), its intellectual parents; and with [decision theory](tradition-decision-theory-and-expected-utility.html) when simulated outcomes feed choice. It should remain distinct from historical and interpretive traditions in one specific way: a model that reproduces a pattern has not explained its meaning or its genesis, and treating simulation output as a substitute for those inquiries is a category error. The governing trade-off is resolution against intelligibility — every added mechanism buys realism at the price of the analyst's ability to say why the model behaves as it does.

## Worked example

A city models traffic to decide whether removing a highway segment will gridlock surrounding streets. An agent-based model with route choice shows traffic redistributing and total travel time falling slightly, as observed in several real removals; sensitivity analysis identifies the demand elasticity at which the result reverses. This reveals that the feared outcome depends on a measurable parameter rather than on intuition about fixed traffic volume. What the model overlooks is induced development, freight and emergency access, and the distributional question of which neighborhoods absorb the redistributed trips. A planning-history analysis would examine how the highway came to divide those neighborhoods. CTP coordination treats the simulation as a possibility claim of a specified kind, checked against [6.7 Distributional and consequence analysis](6-7-distributional-and-consequence-analysis.html) before it becomes a recommendation.

## Reciprocal critique of Critical Technical Pluralism

Modeling exposes CTP's tolerance for unexecuted abstraction. CTP's diagrams, dimensions, and component relations assert that things depend, mediate, and interact, but nothing in the framework requires those assertions to be made precise enough to run — to specify variables, directions, magnitudes, or the conditions under which the claimed relation would fail to appear. A body of knowledge about thinking that never has to survive contact with a formalization can mistake verbal plausibility for understanding, exactly the failure simulation was built to catch. The tradition also offers CTP a standard for its own claims: sensitivity analysis asks which assumption the conclusion turns on, and CTP's conclusions rarely answer. If CTP's architecture is a model of inquiry, modeling practice is entitled to ask for its verification, its validation, and its stated domain of applicability.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.9.6 Adjudication: Mathematical modeling and simulation](adjudication-mathematical-modeling-and-simulation.html), with its register entry [CR-11.9.6](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-9-6).

## References

- Forrester, Jay W. (1961). *Industrial Dynamics*.
- Meadows, Donella H., et al. (1972). *The Limits to Growth*.
- Epstein, Joshua M., and Robert Axtell (1996). *Growing Artificial Societies*.
- Winsberg, Eric (2010). *Science in the Age of Computer Simulation*.
- Oreskes, Naomi, Kristin Shrader-Frechette, and Kenneth Belitz (1994). "Verification, Validation, and Confirmation of Numerical Models in the Earth Sciences."
- Morgan, Mary S., and Margaret Morrison, eds. (1999). *Models as Mediators*.
