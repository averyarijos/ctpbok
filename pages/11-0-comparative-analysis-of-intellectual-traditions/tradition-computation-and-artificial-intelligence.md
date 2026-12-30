---
title: "11.9.8 Computation and artificial intelligence"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-computation-and-artificial-intelligence.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.9.8 Computation and artificial intelligence

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.9 Decision and mathematical traditions](11-9-decision-and-mathematical-traditions.html)

Computation is a formal theory — of what can be calculated, by what procedures, at what cost — that became an engineering discipline; [artificial intelligence](a-glossary-index.html#glossary-artificial-intelligence) is a research programme and industry built on it, aimed at systems that perform tasks associated with intelligence. Neither is a single school: symbolic AI, statistical machine learning, connectionism, and robotics have incompatible commitments and a history of mutual displacement. Claims must be sorted by kind: theorems about computability and complexity, empirical benchmark results, engineering claims about deployed systems, and speculative claims about minds and futures. The tradition's public discourse routinely blends all four.

## Identification and historical constitution

Alan Turing's 1936 formalization of [computation](c-glossary-index.html#glossary-computation) and the Church–Turing thesis defined the field's theoretical core; stored-program computers after the Second World War made it material. AI was named at the Dartmouth workshop of 1956, and its first decades pursued symbolic reasoning, search, and expert systems, punctuated by funding collapses — the AI winters — when promises outran capability. Statistical machine learning displaced symbolism from the 1990s, and deep learning after 2012, powered by large datasets, graphics processors, and transformer architectures from 2017, produced the current generation of large language and multimodal models.

## Philosophical constitution

The tradition's founding ontology treats cognition as information processing: minds and machines alike manipulate representations according to rules, an assumption symbolic AI made explicit and connectionism revises by distributing representation across weighted networks. Epistemically, contemporary machine learning is inductive and correlational at scale — it fits functions to data — which gives it power over pattern and weakness over mechanism, causation, and novelty. Normative commitments enter through objective functions: a system optimizes what its loss function and training data encode, so values are present as engineering choices, often unexamined. Agency is the contested term: systems exhibit goal-directed behavior without settled answers about understanding, intention, or responsibility, and the tradition divides between those who treat such questions as empirical, those who treat them as conceptual confusion, and those who defer them. Causality is typically bracketed in favor of prediction, with causal machine learning a minority corrective.

## Functional and technical architecture

The primary functions are automation of inference, pattern recognition, generation, and control at speeds and scales no human process matches. Units of analysis are the [algorithm](a-glossary-index.html#glossary-algorithm), the model, the dataset, and increasingly the deployed socio-technical system. Tools include search and planning, probabilistic graphical models, neural network training by gradient descent, reinforcement learning, and evaluation by held-out benchmarks. Inputs are data and compute; outputs are predictions, classifications, generated artifacts, and actions. Characteristic failure modes follow from the architecture: distribution shift between training and deployment, spurious correlation, benchmark gaming, opaque internal representations, and confident error.

## Actuality and possibility

Computation redefines possibility twice over. Computability theory draws a hard line — some problems no algorithm solves — and complexity theory grades the rest by resource cost, making [technical possibility](t-glossary-index.html#glossary-technical-possibility) a precise, if shifting, frontier. Machine learning adds a second sense: possibility as the distribution a model has learned, so generated outputs explore a space defined by training data. Counterfactual reasoning is available through simulation and intervention on models, but a model's counterfactuals are only as trustworthy as its causal structure, which purely predictive models lack. Feasibility in this tradition is dominated by compute, data, and energy costs, and by the institutional question of who controls them; transformation of work, knowledge production, and power is the tradition's largest actual effect and the one its internal methods are least equipped to evaluate.

## Totality and particularity

Neural networks are the field's standing exhibit on parts and wholes: capabilities emerge from millions of simple units, no one of which contains the behavior, and interpretability research struggles to recover particular mechanisms from the whole. This emergence is real and also routinely over-read, since emergent behavior in a trained network is still a deterministic function of architecture, data, and objective — a whole fully constituted by particulars, however illegible.

## Critical evaluation

The achievements are not in doubt: computation transformed science, industry, and daily life, and modern AI systems perform translation, recognition, and generation tasks that were open problems a decade ago. The criticisms are structural. Benchmarks overstate capability and invite gaming; training data encode historical bias that systems reproduce at scale; opacity obstructs accountability; concentration of compute and data concentrates power; environmental costs are large and growing; and the field's rhetoric — intelligence, understanding, reasoning — systematically claims more than its methods establish. Some failures are engineering problems under active repair; others, such as optimizing engagement or prediction in domains where the objective itself is contested, are constitutive: the method requires a specifiable objective, and supplying one settles by technical means a question that may be political. Distinguishing those cases is the beginning of competent criticism.

## Mapping to the CTPBOK

The relation is reciprocal in a way true of no other tradition here, since CTP is both a methodology for thinking with such systems and a candidate methodology for governing them. Affinities include [2.8 Representation and modeling](2-8-representation-and-modeling.html), where learned representations test CTP's account of abstraction; [6.9 Uncertainty, ignorance and adaptive judgment](6-9-uncertainty-ignorance-and-adaptive-judgment.html), where calibrated model uncertainty is a working example; and [8.7 Methodological interoperability](8-7-methodological-interoperability.html), since AI systems are now methodological actors whose outputs must be integrated without flattening. Incompatibilities center on [1.6 Technical rationality and intellectual autonomy](1-6-technical-rationality-and-intellectual-autonomy.html) and [4.4 Power and dependency critique](4-4-power-and-dependency-critique.html): dependence on opaque, concentrated systems is precisely what those components interrogate. Complementarity, not equivalence or established influence in either direction, is the accurate characterization.

## Methodological interoperability

Computation combines with [information theory](tradition-information-theory.html) and [statistical inference and measurement theory](tradition-statistical-inference-and-measurement-theory.html), its mathematical foundations; with [mathematical modeling and simulation](tradition-mathematical-modeling-and-simulation.html), which it accelerates and partly absorbs; and with [cognitive science and metacognition](tradition-cognitive-science-and-metacognition.html), with which it has exchanged models for seventy years. It should remain distinct from critical and interpretive traditions in one respect: predictive performance does not settle questions of legitimacy, meaning, or distribution, and importing a model's output as if it settled them is the characteristic category error of the current period. The governing trade-off is capability against accountability — the most powerful systems are generally the least inspectable, and choosing them is choosing that trade.

## Worked example

A benefits agency deploys a model to flag applications for fraud investigation. The model finds patterns in historical enforcement data and flags cases with high measured accuracy against past investigations. This reveals statistical regularities no manual process could detect at scale. What it overlooks is that the training labels record where the agency previously looked, not where fraud was; that flagged applicants bear delay and stigma the accuracy metric does not count; and that caseworkers defer to scores they cannot interrogate. A critical institutional analysis starts from those facts. CTP coordination would require the deployment to pass [4.6 Epistemological critique and adversarial testing](4-6-epistemological-critique-and-adversarial-testing.html) and [6.7 Distributional and consequence analysis](6-7-distributional-and-consequence-analysis.html) before accuracy is allowed to count as success.

## Reciprocal critique of Critical Technical Pluralism

This tradition challenges CTP from two directions at once. As capability, it asks why a meta-methodology of thinking should not itself be partly mechanized — operation selection, cross-referencing, consistency checking, and adversarial search are tasks at which systems now outperform unaided analysts, and CTP's silence about its own computational implementation looks increasingly like an unexamined humanist premise. As power, it shows that methodological pluralism is not only an intellectual stance but an infrastructural condition: if the tools of inquiry are owned by few firms, trained on unconsented data, and optimized for engagement, then the plurality CTP celebrates is being decided upstream of any analyst's choices. CTP currently theorizes neither its mechanization nor its material dependence adequately. A framework that cannot say which of its operations should be delegated to machines, under what verification, and at whose expense, is incomplete in the environment where it will actually be used.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.9.8 Adjudication: Computation and artificial intelligence](adjudication-computation-and-artificial-intelligence.html), with its register entry [CR-11.9.8](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-9-8).

## References

- Turing, Alan M. (1936). "On Computable Numbers, with an Application to the Entscheidungsproblem."
- McCarthy, John, et al. (1955). "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence."
- Russell, Stuart, and Peter Norvig (2021). *Artificial Intelligence: A Modern Approach*, 4th edition.
- Vaswani, Ashish, et al. (2017). "Attention Is All You Need."
- Bender, Emily M., et al. (2021). "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?"
- Mitchell, Melanie (2019). *Artificial Intelligence: A Guide for Thinking Humans*.
