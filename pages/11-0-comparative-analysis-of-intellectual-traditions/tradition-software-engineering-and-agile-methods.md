---
title: "11.7.7 Software engineering and agile methods"
keywords: CTPBOK, intellectual traditions
sidebar: mydoc_sidebar
permalink: tradition-software-engineering-and-agile-methods.html
folder: 11-0-comparative-analysis-of-intellectual-traditions
---

# 11.7.7 Software engineering and agile methods

[11.0 Comparative Analysis of Intellectual Traditions](11-0-comparative-analysis-of-intellectual-traditions.html) › [11.7 Engineering and design traditions](11-7-engineering-and-design-traditions.html)

Software engineering is a professional discipline for building and evolving software systems; agile methods are a family of methodological frameworks within and against it that organize development around short feedback cycles and changing requirements. The pairing is instructive: a discipline that began by imitating classical engineering produced, from its own failures, a movement that contests classical engineering's central premise — that the artifact can be fully specified before it is built.

## Identification and historical constitution

The term was promoted at NATO conferences in 1968 and 1969 responding to late, over-budget, unreliable software. Early decades imported engineering forms: requirements specification, structured design, waterfall life cycles, formal methods, and maturity models. Persistent failure of plan-driven development for volatile products, together with the economics of cheap change in software, produced iterative and incremental methods — spiral model, rapid application development, extreme programming — codified in the Agile Manifesto (2001), which valued working software, customer collaboration, and response to change over comprehensive documentation and contract negotiation. Scrum, Kanban, DevOps, and continuous delivery extended the logic from development to operations. Internal diversity is wide: formal-methods and safety-critical software engineering remain plan-driven for good reason, while product software is predominantly iterative. The originating problem was that software's malleability made both chaos and rigidity expensive.

## Philosophical constitution

Ontologically, software is unusual: an artifact that is pure structure, copied at near-zero cost, whose behavior emerges from interaction with data, users, and other systems at runtime. Epistemologically, agile methods are empiricist and fallibilist — requirements are hypotheses, working software is evidence, and feedback cycles are experiments. Plan-driven branches are rationalist in aspiration: correctness by construction and proof. The axiology of agile practice prizes delivered value, adaptability, and team sustainability; its critics note that "value" defaults to the product owner's priorities. Causality is socio-technical: outcomes depend as much on team structure and communication as on code, a point formalized in Conway's law. Agency is deliberately located in self-organizing teams, against managerial specification of tasks.

## Functional and technical architecture

Primary functions are to elicit and prioritize needs, design [architecture](a-glossary-index.html#glossary-architecture), implement, test, deploy, operate, and evolve software under change. Units of analysis range from code modules and services to teams and value streams. Characteristic reasoning is iterative decomposition with continuous [verification](v-glossary-index.html#glossary-verification): automated tests, continuous integration, and small batches make each change checkable. Methods include version control, code review, test-driven development, refactoring, backlog prioritization, retrospectives, and observability in production. Inputs are needs, constraints, and operational feedback; outputs are working, evolving systems and evidence about their use. Agile forms apply where requirements are volatile and feedback is fast; they are insufficient alone where failure is irreversible, regulation demands traceability, or hardware coupling makes iteration slow.

## Actuality and possibility

Software engineering's modal insight is that possibility is cheap to explore and actuality is what users do with the deployed system, which routinely differs from specification. [Prototypes](p-glossary-index.html#glossary-prototype), minimum viable products, and feature flags materialize alternatives so that possibility can be tested against behavior rather than opinion. [Feasibility](f-glossary-index.html#glossary-feasibility) is probed by spikes and increments rather than estimated in the abstract. Counterfactual reasoning appears in A/B testing, where alternative configurations run concurrently on real populations — with ethical questions the tradition handles unevenly. Historical contingency accumulates as technical debt: past decisions constrain present possibility, and the discipline's maturity shows in whether debt is made visible and priced. Transformation is continuous; a software system is never finished, only maintained or abandoned.

## Totality and particularity

A software system is a totality whose behavior emerges from module interactions, data, load, and user adaptation; no module's correctness guarantees the whole. [Architecture](a-glossary-index.html#glossary-architecture) is the discipline's mediation between totality and particularity: boundaries, interfaces, and dependency rules that let parts change without destabilizing the whole. Microservices pushed particularity further, gaining independent deployability at the cost of distributed-system totality problems. Reductionism appears as unit-test coverage mistaken for system quality; empty holism as architecture diagrams unconnected to code. The tradition's hard-won lesson is that structure must be continuously verified against the running system, because representations drift.

## Critical evaluation

The discipline's achievements are substantial: version control, automated testing, continuous delivery, and iterative feedback demonstrably improve software outcomes, and agile methods corrected real pathologies of plan-driven development. Criticisms are also substantial. Agile as implemented in large organizations often retains command-and-control while adopting the vocabulary — ceremonies without authority. Estimation rituals, velocity metrics, and backlog management can become surveillance rather than learning. The tradition underweights maintenance, accessibility, security, and the externalities of platforms, and its product-owner model concentrates normative authority. Overextension occurs when sprint logic is applied to problems — research, policy, infrastructure — whose feedback cycles are years long. Unresolved: engineering discipline for machine-learned components, and accountability for systems whose behavior no team fully comprehends.

## Mapping to the CTPBOK

Affinity is closest with [7.4 Experimental, adaptive, and reproductive thinking](7-4-experimental-adaptive-and-reproductive-thinking.html#74-experimental-adaptive-and-reproductive-thinking) and [7.5 Experimental design and iterative learning](7-5-experimental-design-and-iterative-learning.html#75-experimental-design-and-iterative-learning): short cycles, feedback, and revision are functionally equivalent to CTP's adaptive judgment, though developed independently in software practice. [8.8 Methodological economy and closure](8-8-methodological-economy-and-closure.html#88-methodological-economy-and-closure) parallels the agile insistence on small batches and deferred commitment; [6.9 Uncertainty, ignorance and adaptive judgment](6-9-uncertainty-ignorance-and-adaptive-judgment.html#69-uncertainty-ignorance-and-adaptive-judgment) parallels requirements-as-hypotheses. These are affinities and equivalences, not documented influence in either direction. Complementarity: software engineering supplies CTP with working disciplines of versioning, testing, and change management that CTP lacks; CTP supplies [4.4 Power and dependency critique](4-4-power-and-dependency-critique.html#44-power-and-dependency-critique) of platform power and [4.7 Formation and revision of objectives](4-7-formation-and-revision-of-objectives.html#47-formation-and-revision-of-objectives) for backlogs, whose priorities are political decisions presented as queue order. Incompatibility appears where velocity displaces judgment about whether the thing should exist.

## Methodological interoperability

It combines with [requirements engineering](tradition-requirements-engineering.html) when acceptance criteria give stories verifiable form, with [human-centered design](tradition-human-centered-design-and-design-thinking.html) when discovery and delivery are run as dual tracks, and with [resilience and safety engineering](tradition-resilience-and-safety-engineering.html) where deployment risk demands assurance beyond tests. It is a component discipline within [systems engineering](tradition-systems-engineering.html) for software-intensive systems, where the tension between baselined requirements and iterative delivery must be managed explicitly rather than denied. It conflicts with [model-based systems engineering](tradition-model-based-systems-engineering.html) over model maintenance, and with critical traditions when experimentation on users proceeds without consent. Combination is warranted by matching cycle length to feedback latency and irreversibility: iterate what can be reversed, assure what cannot.

## Worked example

Consider a city building a permit-application portal. Agile development delivers a narrow slice — one permit type, end to end — observes where applicants fail, and iterates on forms, status tracking, and payment. It reveals actual behavior quickly and avoids specifying the whole system from committee conjecture. It may overlook applicants without digital access, for whom the portal is a new barrier, and the regulatory purposes behind requirements that look like mere friction. [Human-centered design](tradition-human-centered-design-and-design-thinking.html) widens the user evidence; CTP's [6.7 Distributional and consequence analysis](6-7-distributional-and-consequence-analysis.html#67-distributional-and-consequence-analysis) and [3.9 Agent, institutional, and interpretive thinking](3-9-agent-institutional-and-interpretive-thinking.html#39-agent-institutional-and-interpretive-thinking) surface exclusion and institutional purpose. Integration improves inquiry when iteration speed is matched with distributional checking each cycle, not after launch.

## Reciprocal critique of Critical Technical Pluralism

Software engineering asks CTP why it has no version control discipline for itself in practice, no test suite for its operations, no continuous integration of revisions, and no deprecation policy for superseded components. CTP's operations are stated without executable examples against which a revision could be regression-tested; a change to one component can silently break the guidance of another. Agile practice also challenges CTP's tempo: CTP theorizes adaptive judgment but provides no cadence, no feedback mechanism from practitioners, and no backlog by which proposed improvements are prioritized against evidence of use. Finally, the tradition notes that CTP's artifact is maintained like a book in a domain that learned, painfully, that artifacts maintained like books decay. A meta-methodology for thinking in a computational age should meet the maintenance standards of the systems it analyzes.

*Adjudication:* this reciprocal critique is adjudicated in [12.4.7.7 Adjudication: Software engineering and agile methods](adjudication-software-engineering-and-agile-methods.html), with its register entry [CR-11.7.7](12-11-constitutive-revision-register-and-architectural-traceability.html#cr-11-7-7).

## References

- Beck, K., et al. "Manifesto for Agile Software Development." 2001.
- Brooks, F. P. *The Mythical Man-Month*. Addison-Wesley, 1975.
- Sommerville, I. *Software Engineering*. Pearson.
- Schwaber, K., and Sutherland, J. *The Scrum Guide*.
- Humble, J., and Farley, D. *Continuous Delivery*. Addison-Wesley, 2010.
- Forsgren, N., Humble, J., and Kim, G. *Accelerate: The Science of Lean Software and DevOps*. IT Revolution, 2018.
