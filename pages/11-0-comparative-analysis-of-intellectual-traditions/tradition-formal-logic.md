---
title: "11.3.1 Formal logic"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-formal-logic.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.3.1 Formal logic

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.3 Logic and argumentation](11-3-logic-and-argumentation.html)

Formal logic is a formal discipline and family of technical methods, not a philosophical school in the doctrinal sense: it studies which conclusions follow from which premises in virtue of form alone, using precisely defined languages, rules of inference, and notions of truth in a [model](m-glossary-index.html#glossary-model). Its subject matter is consequence, [validity](v-glossary-index.html#glossary-validity), and [consistency](c-glossary-index.html#glossary-consistency), rather than the truth of any particular claim about the world.

## Identification and historical constitution

Aristotle's syllogistic was the first systematic treatment of valid inference, and Stoic logicians developed a propositional logic of conditionals. Medieval logicians elaborated theories of supposition and consequence. The modern discipline begins with Frege's *Begriffsschrift* (1879), which introduced quantification and a fully formal language, and with Russell and Whitehead's *Principia Mathematica* (1910–1913). Hilbert's programme, Gödel's incompleteness theorems (1931), Tarski's semantic theory of truth, and Turing's work on computability then defined both the power and the principled limits of formal systems. The problems it originally sought to resolve were foundational: securing mathematical proof, exposing hidden assumptions, and determining what mechanical or rule-governed reasoning can and cannot achieve. Internal branches now include classical propositional and predicate logic, modal, temporal, deontic, intuitionistic, paraconsistent, and many-valued logics, proof theory, model theory, recursion theory, and formal argumentation frameworks.

## Philosophical constitution

Formal logic is ontologically thin by design. Classical logic assumes a domain of objects, predicates true or false of them, and bivalence; other logics deliberately relax these commitments, so the tradition as a whole does not impose one ontology. Its epistemology is structural: a valid [inference](i-glossary-index.html#glossary-inference) transmits truth from premises to [conclusion](c-glossary-index.html#glossary-conclusion) without adding information, which makes it a check on reasoning rather than a source of new empirical knowledge. Causality and agency are not its native categories; they must be encoded, for example in temporal or deontic systems, and the encoding choices are where substantive assumptions enter. Its normative commitment is to explicitness: whatever does the work in an argument should appear as a [premise](p-glossary-index.html#glossary-premise) or a rule, open to inspection.

## Functional and technical architecture

The unit of analysis is the well-formed formula and the derivation or model. Inputs are premises formalized in a chosen language; transformations are licensed inference rules or semantic evaluation across models; outputs are verdicts — valid or invalid, consistent or inconsistent, provable or unprovable — together with proofs or countermodels that certify them. Characteristic techniques include natural deduction, sequent calculi, truth tables, resolution, and automated theorem proving and model checking. Effective application requires that the matter at hand survive formalization: where terms are vague, context-dependent, or essentially contested, the formalization itself becomes the contested step.

## Actuality and possibility

Formal logic treats possibility with unusual precision. A countermodel is a fully specified possible situation in which premises hold and the conclusion fails; modal logics formalize necessity and possibility directly, and Kripke semantics represents alternative possibilities as accessible worlds. This gives a disciplined sense of what *could* be the case given stated constraints. What it does not supply is material possibility: logical consistency is necessary but far from sufficient for technical realizability, feasibility, or historical reachability. A consistent description of an arrangement says nothing about whether the resources, institutions, or causal pathways exist to bring it about. Confusing these senses of possibility is the characteristic overextension of the formal approach.

## Totality and particularity

A formal system is a totality of a specific kind: its theorems are determined by its axioms and rules as a whole, and small changes can have global effects, as Gödel's results showed for sufficiently strong systems. At the same time, model theory is resolutely particularist — truth is evaluated in individual structures, and a claim's status can vary across models. Formal logic thus refuses both naive holism and naive atomism: the whole constrains, but particular models adjudicate. Its reductionist risk lies elsewhere, in treating whatever resists formalization as unreal or unimportant rather than as merely unformalized.

## Critical evaluation

Its strengths are unmatched where they apply: certainty about consequence, detection of hidden premises and equivocation, machine-checkable proof, and precise statements of its own limits. Its limitations are mostly boundary conditions rather than defects. Validity is not soundness — a valid argument from false premises establishes nothing. Formalization is lossy and theory-laden; relevance, implicature, defeasibility, and the pragmatic force of utterances fall outside classical consequence, which is why non-monotonic and argumentation-theoretic extensions exist. Expressive power trades against decidability. External criticism, from informal logicians and rhetoricians, that formal logic mistakes a special case of reasoning for reasoning itself is fair against imperial versions of the discipline, less so against the discipline properly scoped.

## Mapping to the CTPBOK

The relationship is one of affinity and functional equivalence in specific operations, not documented direct influence on CTP's architecture. Formal logic's consequence-checking is functionally equivalent to parts of 1.7 Epistemic warrant and 4.6 Epistemological critique and adversarial testing, where a rebutter or countermodel does the critical work, and to 6.8 Epistemic adjudication insofar as rival claims must first be stated consistently. Its modal apparatus is complementary to 5.6 Modal differentiation and possibility frontier, which needs exactly the distinction between logical and material possibility that logic supplies. There is a genuine incompatibility of temperament with 1.2 Epistemic fallibilism and realism if validity is mistaken for certainty about the world; properly understood, the two are compatible, since logic certifies transitions, not premises.

## Methodological interoperability

Formal logic combines well as a component inside larger inquiries: formalizing a policy rule set to test for contradiction, checking a requirements specification, or structuring argumentation computationally. It should remain distinct where the question is whether premises are acceptable, whether a term is being used equivocally in practice, or what an audience will find compelling — questions belonging to [informal logic and argumentation theory](tradition-informal-logic-and-argumentation-theory.html), [rhetoric](tradition-rhetoric.html), and empirical inquiry. [Bayesian reasoning](tradition-bayesian-reasoning.html) extends its concern with coherent belief into graded uncertainty; the two are complementary, not rivals, though they disagree about whether rationality is primarily qualitative or quantitative.

## Worked example

A housing authority states: every household above the income threshold is ineligible; the Alvarez household received assistance; therefore the Alvarez household is below the threshold. Formalized, the inference is invalid as stated — receipt of assistance does not entail eligibility under the rule, since exceptions, errors, and grandfathering are possible. The countermodel makes the missing premise visible: assistance is granted *only* to eligible households. Logic reveals the gap; it cannot say whether that premise is true of the authority's practice. An institutional inquiry would examine case records, while CTPBOK coordination would route the formal check to adversarial testing (4.6) and the missing premise to analysis of actuality (3.0). Integration improves inquiry precisely because each method is confined to what it can establish.

## Reciprocal critique of Critical Technical Pluralism

Formal logic exposes a real weakness in CTP: its operations are described in prose, and prose descriptions of reasoning can conceal equivocation, scope ambiguity, and invalid transitions between components. CTP claims that conclusions should not carry more warrant than their inputs support, but it provides no formal or even semi-formal calculus for checking whether a synthesis actually follows from the analyses it integrates, or whether two components' outputs are mutually consistent. A logician would also note that CTP's vocabulary — warrant, rebutter, undercutter — is borrowed from argumentation theory without the precise semantics those terms have in formal argumentation frameworks, creating an appearance of rigor that the underlying apparatus does not yet cash out. CTP could answer by formalizing selected interfaces, but it has not done so, and its pluralism sometimes functions as a reason not to try.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.3.1 Adjudication: Formal logic](adjudication-formal-logic.html), with its register entry [CR-11.3.1](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-3-1).

## References

- Aristotle, *Prior Analytics*.
- Frege, Gottlob, *Begriffsschrift* (1879).
- Russell, Bertrand, and Alfred North Whitehead, *Principia Mathematica* (1910–1913).
- Gödel, Kurt, "On Formally Undecidable Propositions of Principia Mathematica and Related Systems" (1931).
- Tarski, Alfred, "The Concept of Truth in Formalized Languages" (1933).
- Enderton, Herbert B., *A Mathematical Introduction to Logic* (1972).
- Priest, Graham, *An Introduction to Non-Classical Logic* (2008).
