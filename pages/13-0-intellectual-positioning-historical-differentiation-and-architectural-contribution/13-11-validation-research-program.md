---
title: "13.11 Validation research program"
keywords: CTPBOK, validation, research program, comparative test, falsification, pre-registration
sidebar: mydoc_sidebar
permalink: 13-11-validation-research-program.html
folder: 13-0-intellectual-positioning-historical-differentiation-and-architectural-contribution
---

# 13.11 Validation research program

[13.0 Intellectual Positioning, Historical Differentiation, and Architectural Contribution](13-0-intellectual-positioning-historical-differentiation-and-architectural-contribution.html) › 13.11 Validation research program

*Status: published in the web edition (December 30, 2026). The Zenodo Version 3.0 deposit remains the authoritative deposited edition; Sections 11–13 await a versioned deposit. AI-assisted elaboration under the author's direction.*

The CTPBOK states its own validation standard and does not meet it. Section 9.11 specifies a comparative test — fresh cases with known ground truth, clean cases where indiscriminate skepticism carries a cost, three arms comprising competent practice, competent practice supplemented by named components, and discretionary use of the full framework, scoring fixed before submissions are seen — and states that claims that CTP improves judgment require comparative evidence against credible alternatives. Section 12.10 extends that standard to the architecture as a whole, lists observations that would count against CTP, and sets threshold conditions under which operations are removed, components replaced, domains restructured, or the CTPBOK superseded. As §12.10 records, none of this has been run: no matched inquiries, no completed adversarial review by independent practitioners, no practitioner feedback study. This page converts that standard into a staged research program concrete enough to be criticized, costed, and — where resources allow — executed. It is a specification, not a report. Nothing here should be read as evidence that the program will succeed, or that CTP will survive it.

## Three objects of validation

Confusing what is being validated is the first way validation programs deceive. Three distinct claims need three distinct tests.

**The architecture** — that organizing inquiry into eight domains, 64 components, and 143 operations helps practitioners find, select, and combine operations better than alternative organizations, including the organizations implicit in CST/CSP, multimethodology, and SEBoK. This is tested by selection and navigation performance and by comparative inquiry outcomes, not by the corpus's internal coherence.

**The operations** — that individual operations, such as evidential warrant (§1.7) or objective formation (§4.7), improve the specific judgments they address. This is tested operation by operation, including omission tests: if removing an operation changes nothing, the operation is idle in that task class, whatever its architectural symmetry.

**The orchestration claim** — that selecting operations by decisive uncertainty, composing them under handoff claim-strength discipline, and closing provisionally produces better-justified conclusions at acceptable cost than selecting by methodology, habit, or intuition. This is the framework's central and most exposed claim, and the hardest to test, because it is a claim about a discipline of judgment rather than a technique.

A result for one object does not transfer to the others. Operations could prove valuable while the architecture that houses them proves cumbersome — in which case §9.11's logic says teach the operations. The architecture could aid navigation while orchestration adds nothing over competent multimethodology — in which case the honest product is a reference work, not a meta-methodology. The program below keeps the three objects separate in design and reporting.

## Comparative case studies

The first design works the same problem, in parallel, under different methodological governance, and compares the inquiries rather than only their conclusions. Suitable cases are real or realistically reconstructed problems that CTP and its antecedents all claim to address, stated in terms none of them owns: a contested service redesign, a misleading performance gain of the §9.10 kind, a technical system whose failure is disputed. Each case is worked by at least three teams: one guided by the CTPBOK, one by CST/CSP or multimethodology, and one by SSM or systems engineering as the case fits, with team experience balanced and recorded. Teams receive the same source material, the same access to clarification, and a stated time budget; learning time for each approach is recorded separately from application time, following §9.11.

Comparison covers the conclusion reached, the justification offered, defects detected and false alarms raised, alternatives considered, value commitments surfaced and authorized, cost in time and participant burden, and the auditability of the record each team leaves. Criteria are fixed before teams begin, by people who do not benefit from CTP's success, and include criteria drawn from the rival traditions on their own terms — boundary critique for CST, fidelity to participants' meanings for SSM, traceability for systems engineering. Case studies of this kind cannot isolate the method's effect from the team's, and should not pretend to. What they can do is reveal failure modes, cost structures, and category distortions that controlled exercises miss, and generate the hypotheses that controlled designs then test. Under §12.10's discipline, they are pilots and structured prototypes, and must be reported as such.

## Controlled analytical exercises

The second design isolates effects. Analysts are allocated to approaches — CTPBOK-guided, CST/multimethodology-trained, SSM- or SE-trained where relevant, and competent practice without a named framework — balanced by experience, given equivalent practice time, and set tasks with scoring criteria fixed in advance. Three task families cover the claim space:

- **Ill-structured policy inquiry.** A constructed case in which a reported improvement may reflect genuine change, altered inclusion rules, displaced work, or an unresolved mixture, extending §9.11's design. Ground truth is known to the designers; clean cases are included so that suspicion itself is scored.
- **Technical system failure.** A reconstructed failure with incomplete, conflicting records, where the task is to distinguish established facts, contradicted claims, and genuinely open questions, and to propose remedies proportioned to what is known. Scoring rewards restraint where records do not settle causation, not only correct attribution.
- **Interpretive social inquiry.** Material in which preserving divergent participant meanings is central. There is no ground-truth verdict; scoring turns on fidelity to participants' accounts, identification of contrary testimony, and separation of interpretation from attribution of motive — criteria on which CTP may perform poorly, which is why the task family is included.

Scoring uses blinded rubrics: raters score anonymized submissions without knowing which approach produced them, on dimensions stated in advance — defect detection, false alarms, unsupported causal claims, alternative generation, warrant calibration, value-explicitness, traceability, and cost-adjusted quality. Each dimension carries behavioral anchors: for example, warrant calibration scores highest when confidence statements match what the records establish, contradicted, and leave open, and lowest when a single confident verdict covers uneven support. Value disagreements among raters are preserved and reported, not averaged into a false consensus, following §9.11.

Inter-rater reliability is reported with statistics matched to the data type. For categorical judgments — defect present or absent, claim supported or not — chance-corrected agreement coefficients are appropriate: Cohen's kappa for two raters, Fleiss' kappa for a panel rating the same items. For ordinal or numeric rubric scores, the intraclass correlation coefficient (ICC) is appropriate, with the form stated explicitly: whether raters are treated as a sample from a larger pool or as the fixed panel of interest, whether absolute agreement or only consistency is required, and whether the unit is a single rater or the panel average. These choices change the value and its meaning, so an unqualified "ICC" or "kappa" without the design it summarizes is incomplete reporting. Low reliability is itself a finding: it may indict the rubric, the task, or the claim that the dimension can be judged consistently at all, and it caps any conclusion drawn from the scores.

Cost and time are measured as outcomes, not treated as nuisance variables: learning time, application time, and participant burden per arm, so that equal accuracy at greater cost can favor the simpler approach, as §8.8 and §12.10 require. Designs, tasks, rubrics, allocation rules, and interpretation rules are pre-registered — recorded in the §12.11 register or an external registry before data collection — and deviations are reported as deviations, with conclusions stated with and without them where the difference matters. Comparator instructions are reviewed for fairness by practitioners of the comparator tradition; a rival represented by its weakest form invalidates the exercise.

## Independent and adversarial review

Controlled exercises test performance; they do not test whether the framework's categories distort, its pluralism licenses evasion, or its vocabulary substitutes for evidence. Adversarial review, as §12.10 specifies, tasks reviewers with breaking the framework: finding cases its operations mishandle, conclusions its discipline cannot reach, and simpler routes to its successes. Reviewers must include practitioners of rival traditions, who have both the competence and the motive to find real weaknesses, and their findings enter the register with the same standing as internal criticism. Independence is structural, not attitudinal: reviewers are not selected, scoped, and summarized by the author alone; criteria are fixed before results are seen; disagreements are preserved. An adversarial review the author controls is a prototype of criticism, not criticism.

## Reproducibility

Methodological research rarely reproduces in the laboratory sense, but its records can be made inspectable. Each study in this program deposits: the task materials, the exact corpus version used, instructions given to each arm, anonymized submissions, rubrics and anchors, rater scores before adjudication, cost logs, and the pre-registration with its deviations. The §10.10 working forms — evidence records, dependency registers, decision records — supply the record discipline for the inquiries themselves; the versioned, openly licensed corpus supplies the fixed reference against which "CTP-guided" can be checked rather than asserted. Where participant confidentiality prevents full deposit, the restriction and its reason are stated, and the strongest inspectable subset is deposited instead. A result that cannot be inspected counts as a claim, not as evidence.

## Falsification conditions

A program that cannot return a verdict against its subject is not a validation program. The following results, if established under the designs above, count as evidence against CTP's distinctiveness or effectiveness, at the level named, and connect to §12.10's thresholds.

- **No added discrimination** over competent practice or over CST/multimethodology on common problems, across task families: counts against the orchestration claim, and triggers §12.10's scoped preference for the alternative methodology for those purposes.
- **Detection bought with false alarms** on clean cases: counts against the critical apparatus as practiced, and requires revision of the operations that produce indiscriminate suspicion, not celebration of sensitivity.
- **Equal quality at materially greater cost**, with no compensating gain in auditability or transfer: under methodological economy, the simpler approach is preferred for that task class, and CTP's scope claim narrows accordingly.
- **Component idleness** in usage audits and omission tests: operations that never change a conclusion meet §12.10's removal threshold; components outperformed by a rival's equivalent meet its replacement threshold.
- **Adjudication evasion or category distortion** observed in case studies and adversarial review: counts against §6.8's elaboration and against the distorting categories, which are revised rather than defended.
- **Vocabulary capture**: fluency in CTP terminology predicting approval of conclusions better than evidence does. This counts against the body-of-knowledge form itself.
- **Degenerating revision**: register items accumulating — currently 99 proposed, none implemented — with no change ever forced by evidence against prior preference. That pattern, if it persists once evidence exists, meets the spirit of §12.10's supersession condition: revisions absorbing anomalies by relabeling rather than solving problems.

Single studies trigger investigation and replication, not restructuring, except where a logical defect is demonstrated. But thresholds bind in both directions: when a condition is met, the corresponding disposition is entered in the register, and retaining the status quo requires published reasons answering the evidence.

## Usage and omission tests

Two cheaper instruments run throughout. **Usage audits** record which components and operations practitioners actually reach for, in which task classes, and with what reported effect — bearing directly on the hypothesis that some components persist by architectural symmetry rather than need. **Omission tests** rerun inquiries with a component withheld, following §8.9's contribution test and §9.11's three-arm logic: if the reduced framework matches the full one, the omitted part is not earning its cost in that task class. Both instruments produce evidence about the architecture's economy that outcome studies alone cannot, and both are feasible at small scale before any large comparative study is funded.

## A staged program under honest constraints

The CTPBOK is a single-author project without institutional funding, a practitioner community, or independent governance. A program that ignores those constraints will not run, and an unrun program validates nothing. The stages below are ordered by feasibility, each producing a usable result even if later stages never occur.

| Stage | Work | Feasibility and dependencies |
|---|---|---|
| 0. Instrumentation | Usage logging in the web edition and MCP server; a practitioner feedback form tied to specific operations; register discipline for reported failures. | Feasible now, single-author. Produces usage evidence only; must not be reported as effectiveness. |
| 1. Adversarial review | Invite named practitioners of CST, multimethodology, SSM, and systems engineering to attack specified claims; publish findings and dispositions unedited in substance. | Feasible with goodwill; independence requires reviewers control their own text. The cheapest test with real falsifying power. |
| 2. Controlled exercise, one task family | §9.11's design run small: policy-inquiry cases, three arms, blinded rubric scoring, cost measurement, pre-registration. | Needs analyst volunteers and independent raters; feasible as a workshop or course collaboration. A pilot, reported as a pilot. |
| 3. Comparative case studies | Parallel teams on one shared problem, CTPBOK against CST/multimethodology and SSM or SE. | Needs partner practitioners and a host setting; the natural route is collaboration with a university course or practitioner network. |
| 4. Full controlled program | All three task families, powered allocation, reliability reporting, replication by a team other than the author's. | Requires funding and institutional partnership. Not feasible single-author; claiming otherwise would be dishonest. |
| 5. Governance transition | Independent criteria-setting, editorial plurality, and succession arrangements, so validation no longer depends on the person validated. | Precondition for stages 3–4 to mean what they claim; also the remedy for the governance weakness named in §13.10. |

Partnership is therefore not an optional enhancement but the binding constraint: universities teaching systems practice, practitioner communities in CST and multimethodology, and methods researchers who can own design and scoring independently of the author. What the author can supply is the corpus, the stated standard, the register, and a public commitment to the falsification conditions above. What the author cannot supply is independence, and no amount of self-scrutiny substitutes for it — a point second-order cybernetics and §12.13 both make from different directions.

Until some part of this program runs, the correct summary remains §12.10's: a coherent, unusually self-aware synthesis with a stated validation standard it has not met. The program is designed so that running it could shrink CTP to a few teachable components, restructure its domains, displace it for central purposes, or supersede it entirely — and so that not running it remains a visible fact rather than a neutral omission.

## References

- Checkland, Peter, and John Poulter. *Learning for Action: A Short Definitive Account of Soft Systems Methodology, and Its Use for Practitioners, Teachers and Students*. Wiley, 2006.
- Cohen, Jacob. "A Coefficient of Agreement for Nominal Scales." *Educational and Psychological Measurement* 20, no. 1 (1960): 37–46.
- Fleiss, Joseph L. "Measuring Nominal Scale Agreement Among Many Raters." *Psychological Bulletin* 76, no. 5 (1971): 378–382.
- Jackson, Michael C. *Systems Thinking: Creative Holism for Managers*. Wiley, 2003.
- Mingers, John, and John Brocklesby. "Multimethodology: Towards a Framework for Mixing Methodologies." *Omega* 25, no. 5 (1997): 489–509.
- Shrout, Patrick E., and Joseph L. Fleiss. "Intraclass Correlations: Uses in Assessing Rater Reliability." *Psychological Bulletin* 86, no. 2 (1979): 420–428.
