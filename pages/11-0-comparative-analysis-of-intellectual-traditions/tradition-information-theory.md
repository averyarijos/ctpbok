---
title: "11.9.7 Information theory"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-information-theory.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.9.7 Information theory

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.9 Decision and mathematical traditions](11-9-decision-and-mathematical-traditions.html)

Information theory is a formal mathematical theory of communication, coding, and uncertainty reduction, founded as engineering mathematics and since extended into statistics, physics, biology, and computer science. It is not a general theory of meaning, knowledge, or [information](i-glossary-index.html#glossary-information) in the everyday sense, and its most consequential misuses begin by forgetting that. Its claims are theorems about defined quantities — entropy, mutual information, channel capacity — whose application to any real system depends on whether that system can be faithfully represented in the theory's terms.

## Identification and historical constitution

Claude Shannon's "A Mathematical Theory of Communication" (1948), written at Bell Laboratories, defined entropy as a measure of uncertainty in a message source and proved that a noisy [channel](c-glossary-index.html#glossary-channel) has a capacity above which reliable communication is impossible and below which error-correcting codes can achieve it. Warren Weaver's accompanying exposition carried the theory to a general audience and, with it, enduring confusion about meaning. Parallel work by Norbert Wiener on cybernetics, and earlier contributions by Nyquist and Hartley, supplied context. Later development includes rate–distortion theory, network information theory, Kolmogorov complexity as an algorithmic counterpart, information-theoretic statistics, and applications from data compression and cryptography to neuroscience and genomics.

## Philosophical constitution

The theory's founding move is ontological bracketing: Shannon explicitly excluded semantic aspects, defining information by the statistics of symbol selection, not by what symbols mean or whether they are true. Entropy measures uncertainty over an ensemble, so the theory presupposes a probability distribution over possible messages — possibility is quantified as a set of alternatives with weights. Epistemically it is silent about knowledge; a channel can transmit falsehoods at full capacity. Normatively it values fidelity and efficiency of transmission, which are engineering goods that become ideological when imported unexamined into social questions, as if more flow were always better. Agency is minimal — sources, encoders, channels, decoders — and structure is the code and the channel statistics. The implicit assumption is that the ensemble is given; where the set of possible messages is itself contested or evolving, the theory's quantities are defined only after that contest is settled by other means.

## Functional and technical architecture

The primary function is to establish limits and design codes that approach them: how much can be compressed, how much redundancy protection against [noise](n-glossary-index.html#glossary-noise) requires, how much a observation reduces uncertainty about a quantity. Units of analysis are the source, the symbol, the channel, and the code. Core tools are entropy and mutual information, channel capacity theorems, source and channel coding, and their algorithmic relatives in compression and complexity. Inputs are probability distributions over messages and channel transition probabilities; outputs are bounds and constructions. In statistical practice, mutual information and divergence measures quantify dependence and model discrepancy.

## Actuality and possibility

Possibility is the ensemble: the set of messages that might be sent, weighted by probability. Information is then reduction of possibility — learning which member of the set is actual — which gives the theory a precise account of one kind of actualization. Counterfactuals are other ensemble members. This clarity has a price: possibilities outside the ensemble are not improbable but undefined, so genuinely novel messages, new categories, or changed codes fall outside the frame. Feasibility appears as capacity, a hard limit that no ingenuity exceeds, making the theory one of the few in this field that proves impossibility results with practical teeth. Transformation of the ensemble itself — learning a new language, inventing a new distinction — is where the theory hands over to other traditions.

## Totality and particularity

Information-theoretic quantities are properties of distributions, hence of wholes: the information in a particular message is defined only relative to the ensemble it came from, and mutual information is a relation between variables, not a substance either contains. This relational character is the theory's quiet philosophical strength and the source of its misreading, since popular usage treats information as a stuff that flows and accumulates. Decomposition is exact where independence holds and treacherous where it does not; total correlation among parts can exceed or fall short of pairwise measures, and the theory itself supplies the tools — interaction information, partial information decomposition in recent work — to show why part-level accounting misleads about wholes.

## Critical evaluation

Within its domain the theory is among the most successful in applied mathematics: compression, error correction, and modern communications rest on it directly, and its limits are proven, not estimated. The criticisms concern export. Treating entropy as disorder, information as meaning, or channel capacity as a model of human communication produces metaphors that harden into false claims; Shannon and Weaver both warned against this, to limited effect. In social applications, quantifying information flow can displace questions about who may speak, what may be said, and whether what flows is true — [information asymmetry](i-glossary-index.html#glossary-information-asymmetry) in economics is a productive borrowing precisely because it keeps the institutional question visible. The theory is not deficient for bracketing semantics; it is deficient only in the hands of users who forget the bracket.

## Mapping to the CTPBOK

The relationship is one of conceptual affinity at specific joints, with an instructive incompatibility. CTP's concern with what evidence discriminates between accounts — [discriminating evidence](d-glossary-index.html#glossary-discriminating-evidence), [6.1 Evidential and epistemic judgment](6-1-evidential-and-epistemic-judgment.html) — has an information-theoretic analogue in mutual information between observation and hypothesis, and [value of information](v-glossary-index.html#glossary-value-of-information) connects the theory to [8.8 Methodological economy and closure](8-8-methodological-economy-and-closure.html). [2.8 Representation and modeling](2-8-representation-and-modeling.html) gains from coding theory's account of what a representation preserves and what compression destroys. The incompatibility is with [3.10 Meaning, experience and aesthetic judgment](3-10-meaning-experience-and-aesthetic-judgment.html) and [2.5 Standpoint and interpretive inquiry](2-5-standpoint-and-interpretive-inquiry.html): CTP treats meaning as constitutive, information theory brackets it by design. Complementarity holds only if the bracket is remembered.

## Methodological interoperability

Information theory combines with [computation and artificial intelligence](tradition-computation-and-artificial-intelligence.html), where entropy and divergence are working tools; with [first-order cybernetics](tradition-first-order-cybernetics.html), its historical sibling; and with [statistical inference and measurement theory](tradition-statistical-inference-and-measurement-theory.html) in information criteria and minimum-description-length inference. It should remain distinct from hermeneutic and critical traditions until the ensemble question — whose possible messages, defined by whom — has been answered, because the theory cannot ask it. The trade-off is exactness against semantic reach: the quantities are precise because meaning was excluded, and reimporting meaning without redoing the mathematics is the standard error.

## Worked example

A hospital designs an alert system for deteriorating patients. Information theory frames the problem as a channel: physiological signals are the source, sensors and thresholds the encoder, clinicians the decoders, and alarm fatigue is noise destroying capacity. Quantifying mutual information between candidate alert rules and actual deterioration shows that a sensitive rule generating many false alarms transmits less usable information than a slightly less sensitive rule clinicians still trust — a result invisible to accuracy metrics alone. What this overlooks is what alerts mean in a ward's culture, who is blamed for missed deterioration, and whether staffing makes response possible at all. An organizational analysis would start there; CTP coordination uses the capacity result as a constraint within [7.1 Practical judgment and intervention](7-1-practical-judgment-and-intervention.html), not as the decision.

## Reciprocal critique of Critical Technical Pluralism

Information theory asks CTP an embarrassing quantitative question: how much does the framework reduce uncertainty? CTP multiplies distinctions, dimensions, and components, but offers no account of the informational cost of its own apparatus — the channel capacity of the analyst or organization asked to carry 8 domains, 64 components, and 143 operations. A methodology is also a code, and a code whose redundancy, error behavior, and compression losses are unexamined will fail in transmission between practitioners however sound it is in the author's mind. The theory further presses on CTP's use of "information" and related terms, which slide between statistical, semantic, and institutional senses without marking the transitions. CTP's pluralism about meaning is defensible; its inattention to the economics of attention and transmission is a practical limitation the theory makes visible.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.9.7 Adjudication: Information theory](adjudication-information-theory.html), with its register entry [CR-11.9.7](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-9-7).

## References

- Shannon, Claude E. (1948). "A Mathematical Theory of Communication."
- Shannon, Claude E., and Warren Weaver (1949). *The Mathematical Theory of Communication*.
- Cover, Thomas M., and Joy A. Thomas (2006). *Elements of Information Theory*, 2nd edition.
- MacKay, David J. C. (2003). *Information Theory, Inference, and Learning Algorithms*.
- Kolmogorov, Andrey N. (1965). "Three Approaches to the Quantitative Definition of Information."
