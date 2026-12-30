---
title: "11.9.1 Decision theory and expected utility"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-decision-theory-and-expected-utility.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.9.1 Decision theory and expected utility

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.9 Decision and mathematical traditions](11-9-decision-and-mathematical-traditions.html)

Decision theory is a formal theory with an associated prescriptive method, not a discipline in its own right: it sits across mathematics, economics, philosophy, and statistics. Its central object is choice under uncertainty represented as a set of [alternatives](a-glossary-index.html#glossary-alternative), states of the world, [probabilities](p-glossary-index.html#glossary-probability), and consequences valued by a [utility](u-glossary-index.html#glossary-utility) function. Expected utility is its best-known normative rule, not a synonym for the whole field, which also includes decision analysis as a practical craft and non-expected-utility theories developed in response to its failures.

## Identification and historical constitution

Gambling problems supplied the earliest form: Pascal and Fermat reasoned about fair division and expectation in the seventeenth century, and Daniel Bernoulli (1738) proposed that people value increments of wealth with diminishing marginal utility, resolving the St. Petersburg paradox. The modern axiomatic theory dates from von Neumann and Morgenstern's *Theory of Games and Economic Behavior* (1944), which derived a utility representation from axioms over lotteries, and Leonard Savage's *The Foundations of Statistics* (1954), which derived subjective probability and utility jointly from preferences over acts. These works answered a practical and theoretical need: how a rational agent, a firm, or a state should choose consistently when outcomes are uncertain, a problem sharpened by wartime operations research, insurance, and postwar economics.

## Philosophical constitution

The tradition's ontology is deliberately thin: states, acts, and consequences are whatever the modeler partitions them into, so the theory is silent about what the world contains and loud about consistency among choices. Its epistemology is Bayesian in the Savagean line — belief is a degree of confidence disciplined by coherence — while the von Neumann–Morgenstern line takes probabilities as given. Normatively, it claims that preferences satisfying completeness, transitivity, continuity, and independence should be representable as maximizing expected utility; this is a [normative](n-glossary-index.html#glossary-normative) claim about coherence, not a descriptive claim that people do choose this way, and not by itself a moral claim about whose utility counts. Causality enters only through the act–state–consequence mapping; agency is located in a single choosing subject whose values are treated as given, which is both its clarity and its characteristic exclusion. Implicit assumptions include that consequences can be enumerated in advance, that preferences are stable over the decision horizon, and that trade-offs among values are compensable at some rate.

## Functional and technical architecture

The primary function is to make a choice auditable: decompose it, quantify beliefs and values separately, combine them by an explicit rule, and test how the recommendation changes when inputs change. Units of analysis are the decision node, the chance node, and the consequence. Characteristic tools are decision trees, influence diagrams, utility elicitation by standard gambles or certainty equivalents, [sensitivity analysis](s-glossary-index.html#glossary-sensitivity-analysis), and [value-of-information](v-glossary-index.html#glossary-value-of-information) calculations that price further inquiry before committing. Inputs are a framed option set, probability judgments, and value judgments; the transformation is expectation; the output is a ranking plus the conditions under which it reverses.

## Actuality and possibility

Possibility here is a probability space: the set of states the model admits, each weighted. This gives possibility a precise grammar — counterfactuals are alternative acts evaluated over the same states — but it also forecloses possibilities outside the partition. A state not represented receives probability zero by construction, so the theory's possibility frontier is set at the framing stage, before any calculation. Technical realizability and feasibility appear as constraints on the act set rather than as objects of inquiry, and transformation of the situation itself — changing the states, the options, or the chooser's values — lies outside the standard model, though sequential and adaptive variants partially recover it by treating today's act as buying information and options for tomorrow.

## Totality and particularity

Expected utility is aggregative: a whole course of action is valued as a weighted sum over particular outcomes, and separability assumptions let parts be valued independently of the whole. This is powerful where independence approximately holds and misleading where it does not — where outcomes interact, where a loss in one domain cannot be compensated by gain in another, or where the meaning of an outcome depends on the path taken. The tradition neither presupposes holism nor reductionism in general; it presupposes decomposability for the case at hand, and its more careful practitioners treat failure of independence as diagnostic information about the framing rather than as noise.

## Critical evaluation

The strengths are real: no other tradition forces beliefs, values, and their combination into the open with comparable precision, and the axioms expose inconsistency that informal judgment hides. The limitations are equally well documented. Allais and Ellsberg showed systematic violations of independence and of subjective probability under ambiguity; completeness fails when values are genuinely incomparable; elicited utilities are unstable under framing; and the theory has nothing internal to say about how the option set was generated, whose values were elicited, or whether maximizing is the right posture toward irreversible, catastrophic, or rights-constrained outcomes.

## Mapping to the CTPBOK

The relationship is one of conceptual affinity and partial functional equivalence, not documented direct influence on the CTPBOK's architecture. Decision theory formalizes what [6.6 Trade-off and opportunity reasoning](6-6-trade-off-and-opportunity-reasoning.html) and [6.5 Feasibility, viability, and robustness reasoning](6-5-feasibility-viability-and-robustness-reasoning.html) treat qualitatively, and it gives [6.9 Uncertainty, ignorance and adaptive judgment](6-9-uncertainty-ignorance-and-adaptive-judgment.html) a calculus for the reducible-uncertainty case. Its insistence on separating belief from value complements [1.5 Normative transparency](1-5-normative-transparency.html), and value-of-information analysis operationalizes the economy-of-inquiry concern in [8.8 Methodological economy and closure](8-8-methodological-economy-and-closure.html). The incompatibility is equally specific: CTP's [6.4 Objective plurality and multi-agent judgment](6-4-objective-plurality-and-multi-agent-judgment.html) and [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html) deny that objectives are simply given inputs, which the standard model must assume.

## Methodological interoperability

Decision theory combines well with [behavioral decision research](tradition-behavioral-decision-research.html), which supplies realistic accounts of the chooser the axioms idealize; with [multi-criteria decision analysis](tradition-multi-criteria-decision-analysis.html), which relaxes the single utility function; and with [statistical inference and measurement theory](tradition-statistical-inference-and-measurement-theory.html), which disciplines the probabilities. It should remain distinct from traditions that contest the framing itself — critical and interpretive approaches — until the framing has survived their scrutiny; applying expected utility first and critiquing later usually means the critique arrives after the option set has hardened. The governing trade-off is precision against closure: every gain in calculability is bought by fixing something that another tradition might legitimately reopen.

## Worked example

A city must choose between reinforcing a flood barrier now, buying out the most exposed properties, or waiting for a better climate model. Decision analysis enumerates flood states with probabilities, values property damage, displacement, and deaths on a common utility scale elicited from officials, and computes expected utilities; sensitivity analysis shows the ranking reverses if the probability of the extreme state exceeds a stated threshold, and value-of-information analysis prices the improved model against the cost of delay. This reveals exactly which belief the decision turns on. What it can overlook is that buyouts dissolve a neighborhood whose value to residents is not compensable in the elicited scale, and that the option set excludes upstream land-use change. A critical tradition would interrogate the framing; CTP would coordinate both by treating the calculation as valid within its boundary and the boundary itself as an object of [2.3 Boundary determination](2-3-boundary-determination.html).

## Reciprocal critique of Critical Technical Pluralism

Decision theory exposes a genuine weakness in CTP: its qualitative language of trade-offs, robustness, and decisive uncertainty can recommend attention without ever stating how much of one good is being exchanged for another, or what probability would change the conclusion. A pluralism that refuses all commensuration can hide inconsistency behind richness of description, and two analysts applying CTP to the same case may reach opposite recommendations with no internal test of which has reasoned more coherently. Expected utility supplies that test within its scope. CTP's reply — that scope is the issue — is sound but incomplete unless CTP specifies when a question has become closed enough that refusing the calculus is evasion rather than pluralism. That specification is presently underdeveloped.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.9.1 Adjudication: Decision theory and expected utility](adjudication-decision-theory-and-expected-utility.html), with its register entry [CR-11.9.1](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-9-1).

## References

- Bernoulli, Daniel (1738). "Specimen Theoriae Novae de Mensura Sortis."
- von Neumann, John, and Oskar Morgenstern (1944). *Theory of Games and Economic Behavior*.
- Savage, Leonard J. (1954). *The Foundations of Statistics*.
- Raiffa, Howard (1968). *Decision Analysis: Introductory Lectures on Choices under Uncertainty*.
- Keeney, Ralph L., and Howard Raiffa (1976). *Decisions with Multiple Objectives*.
- Ellsberg, Daniel (1961). "Risk, Ambiguity, and the Savage Axioms."
