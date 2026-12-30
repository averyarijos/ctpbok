---
title: "11.3.5 Bayesian reasoning"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-bayesian-reasoning.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.3.5 Bayesian reasoning

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.3 Logic and argumentation](11-3-logic-and-argumentation.html)

Bayesian reasoning is a formal theory and technical method — with an associated philosophical position on rationality — for representing degrees of belief as probabilities and revising them in light of [evidence](e-glossary-index.html#glossary-evidence) by Bayes' theorem. It is best classified as a normative framework for inference under [uncertainty](u-glossary-index.html#glossary-uncertainty), applied across statistics, science, medicine, engineering, and artificial intelligence, rather than as a school of thought with doctrinal commitments beyond coherence and conditionalization.

## Identification and historical constitution

Thomas Bayes's essay on inverse probability was published posthumously in 1763; Laplace developed the approach extensively, and it dominated nineteenth-century probability before frequentist statistics displaced it in the early twentieth century. Its revival came through Ramsey's and de Finetti's subjective probability in the 1920s–1930s, Savage's decision-theoretic foundations (1954), and later computational advances — Markov chain Monte Carlo methods in the 1990s — that made realistic models tractable. Contributors include Jeffreys, Lindley, Jaynes, and Pearl, whose Bayesian networks connected probabilistic reasoning to causal structure. The problem it resolves is how to learn from evidence when hypotheses cannot be deduced or refuted outright: how much should this observation move my belief, and in which direction?

## Philosophical constitution

Bayesianism's ontology is deliberately permissive: probabilities may represent frequencies, propensities, or an agent's credences, and the formalism works in each case, though interpretations diverge sharply. Its epistemology is coherentist and incremental: rational belief is a distribution constrained by the probability calculus, updated by conditionalizing on evidence, so that today's posterior becomes tomorrow's [prior](p-glossary-index.html#glossary-prior). Truth remains the aim, but certainty is approached asymptotically and, on most versions, never legitimately reached for empirical claims. Causality is not native to the theorem — Bayes' rule relates beliefs, not mechanisms — and causal Bayesian networks add structure the calculus alone does not supply. Agency appears as the rational agent whose preferences and credences jointly determine action, linking the tradition to decision theory. Its normative commitment is coherence: beliefs that violate the calculus expose the agent to guaranteed loss under Dutch-book arguments.

## Functional and technical architecture

The unit of analysis is the hypothesis space with a prior distribution over it. Inputs are priors and a likelihood model specifying how probable the evidence is under each hypothesis; the transformation is Bayes' theorem — posterior proportional to prior times [likelihood](l-glossary-index.html#glossary-likelihood); outputs are posterior distributions, predictive distributions, and, with utilities, decisions. Techniques include conjugate updating, hierarchical models that pool information across groups, model comparison by marginal likelihood, sensitivity analysis over priors, and computational sampling. [Bayesian inference](b-glossary-index.html#glossary-bayesian-inference) is effective where hypotheses and likelihoods can be stated explicitly and evidence arrives in identifiable increments; it is strained where the hypothesis space itself is in question, since updating redistributes belief among listed possibilities but cannot create unlisted ones.

## Actuality and possibility

Bayesian reasoning quantifies possibility: every hypothesis in the space carries a degree of belief, and evidence continuously reweights the field of live possibilities rather than eliminating them one by one. This gives a disciplined treatment of [possibility](p-glossary-index.html#glossary-possibility) as graded and revisable, superior to binary possible/impossible where evidence is partial. Its characteristic blindness is the catch-all problem: possibilities outside the model receive no probability and so cannot be revived by any evidence, however anomalous. Material possibility is likewise untouched — a posterior over hypotheses about what is the case says nothing directly about what could be brought about, and intervening to change the world requires causal, not merely probabilistic, structure.

## Totality and particularity

A Bayesian model is a totality in the sense that probabilities must sum to one across the whole hypothesis space: raising belief in one hypothesis necessarily lowers it elsewhere, enforcing a global discipline that piecemeal reasoning lacks. Hierarchical models explicitly relate particulars to wholes, letting individual units borrow strength from the population while retaining their own parameters — a formal negotiation between totality and particularity. The reductionist risk is model imperialism: treating the chosen hypothesis space as the world, so that what the model omits is treated as impossible rather than unmodeled.

## Critical evaluation

Its strengths are coherence, explicitness about starting assumptions, natural handling of partial evidence and small samples, and a unified treatment of estimation, prediction, and decision. The standing criticisms are substantive. Priors can smuggle in conclusions, and for singular, contested questions there may be no defensible prior to start from. Computational tractability can dictate model choice. The requirement of a complete hypothesis space fits closed problems better than open inquiry, where the right hypothesis may not yet have been conceived — the domain of abduction, which Bayesianism scores but does not perform. Philosophically, conditionalization assumes evidence is certain and hypotheses fixed, both idealizations. These are boundary conditions more than refutations, but they mark where the framework must be supplemented.

## Mapping to the CTPBOK

The relationship is complementarity with functional equivalence in one region. Bayesian updating is a formal realization of what 6.1 Evidential and epistemic judgment and 6.9 Uncertainty, ignorance and adaptive judgment describe qualitatively, and its fallibilism is affine to 1.2 Epistemic fallibilism and realism. It complements 5.7 Discovery and intellectual creativity by scoring hypotheses that discovery generates, and 7.5 Experimental design and iterative learning by valuing information. The incompatibility is with any reading of CTP that treats all uncertainty as quantifiable: CTP's 6.9 distinguishes ignorance and deep uncertainty from risk, and Bayesian machinery, applied where priors are manufactured to fill the form, produces precision without warrant — a failure CTP's own categories predict. No direct genealogical influence on CTP is claimed.

## Methodological interoperability

Bayesian reasoning extends [formal logic](tradition-formal-logic.html) from certainty to graded belief and combines with [informal logic and argumentation theory](tradition-informal-logic-and-argumentation-theory.html) where argument schemes supply the qualitative structure that likelihoods then quantify. It is a component within [decision theory and expected utility](tradition-decision-theory-and-expected-utility.html) and contrasts with [statistical inference and measurement theory](tradition-statistical-inference-and-measurement-theory.html) in its frequentist forms, a disagreement about what probability means that should be preserved rather than papered over. It should remain distinct from causal and institutional analysis: a well-calibrated posterior about a correlation is not an explanation, and combining the two requires explicit causal assumptions.

## Worked example

A screening programme introduces a test with 99 per cent sensitivity and 95 per cent specificity for a condition affecting 1 in 1,000 people. A patient tests positive. Intuition says the patient probably has the condition; Bayes' theorem says otherwise: the prior is 0.001, the likelihood ratio is about 20, and the posterior is roughly 2 per cent — most positives are false positives at this base rate. The method reveals what the raw accuracy figures conceal and disciplines the next step, confirmatory testing rather than treatment. What it overlooks is everything around the number: how the result is communicated, who bears the anxiety and cost of false positives, and whether screening this population is justified at all. CTPBOK coordination would pair the calculation with 6.7 Distributional and consequence analysis and [rhetoric](tradition-rhetoric.html) for the communication, keeping the quantitative verdict in its proper place.

## Reciprocal critique of Critical Technical Pluralism

Bayesian reasoning exposes CTP's qualitative vagueness about evidence. CTP instructs inquirers to weigh warrant, consider base rates in spirit, and revise judgments, but it offers no disciplined way to say *how much* a piece of evidence should move a conclusion, and its prose operations can be performed in a way that feels rigorous while double-counting evidence, neglecting base rates, or updating in the wrong direction. Where quantities are available, CTP's refusal to formalize is not pluralism but imprecision. The tradition also challenges CTP's selection metaphor: choosing operations by the decisive uncertainty presupposes that uncertainties can be compared, and Bayesian decision theory shows what such comparison actually requires — explicit probabilities and utilities — which CTP neither supplies nor replaces with an alternative calculus. CTP may reply that many uncertainties resist quantification, which is true, but it has not drawn the boundary with the precision its own standards demand.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.3.5 Adjudication: Bayesian reasoning](adjudication-bayesian-reasoning.html), with its register entry [CR-11.3.5](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-3-5).

## References

- Bayes, Thomas, "An Essay towards Solving a Problem in the Doctrine of Chances" (1763).
- Ramsey, Frank P., "Truth and Probability" (1926).
- de Finetti, Bruno, *Theory of Probability* (1974).
- Savage, Leonard J., *The Foundations of Statistics* (1954).
- Jaynes, Edwin T., *Probability Theory: The Logic of Science* (2003).
- Pearl, Judea, *Probabilistic Reasoning in Intelligent Systems* (1988).
- Gelman, Andrew, et al., *Bayesian Data Analysis* (2013).
