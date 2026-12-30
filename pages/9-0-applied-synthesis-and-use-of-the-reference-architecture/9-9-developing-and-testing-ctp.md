---
title: "9.9 Developing and testing CTP"
keywords: CTPBOK
sidebar: mydoc_sidebar
permalink: 9-9-developing-and-testing-ctp.html
folder: 9-0-applied-synthesis-and-use-of-the-reference-architecture
---

## 9.9 Developing and testing CTP

![Consider Proposed CTP contribution in relation to Credible alternative and observations; outcome: Test limits and incremental benefit.](images/v3-dev/method-9-9-developing-and-testing-ctp.png)

*Analytical aid: Consider Proposed CTP contribution in relation to Credible alternative and observations; outcome: Test limits and incremental benefit.*

**Application.**  Comparative test. Give two analysts the same case, evidence, time and decision question. Have one use CTP and the other use an established approach suited to the problem. Ask reviewers who do not know which approach produced each account to identify specific omissions, unsupported claims, feasible alternatives and reasons the recommendation might fail. Repeat across different problems and vary who uses each approach to reduce the influence of individual skill.

Evidence of contribution. Record where a component exposed a consequential dependency, corrected an inference or changed a decision. Also record time spent, duplicated effort, false leads and cases in which the simpler inquiry reached an equally defensible judgment. Where practical, revisit predictions after implementation.

Reasons to revise. Split a component when practitioners repeatedly need to distinguish operations that produce different judgments. Merge components when they repeatedly yield the same reasoning without improving clarity. Add a component when a recurring omission cannot be corrected through better use of the existing ones. Preserve an account of the problem that prompted each change so that future revisions can be judged against it.

What the example shows.  CTP is submitted to the discipline it imposes on others: a comparative test against a competent rival, blind review, costs counted alongside benefits, and revision rules stated in advance. Each design choice answers a predictable self-deception. Using the same case, evidence, time, and question prevents winning by choosing favorable terrain. Using an established approach suited to the problem prevents defeating a straw rival. Having blind reviewers score specific defects — omissions, unsupported claims, missed alternatives, failure reasons — prevents rewarding vocabulary or bulk. Repetition across problems and rotation of analysts separate the method's contribution from one practitioner's skill. This is the provisional architecture of 9.4 made operational.

**Reasoning**

The middle paragraph defines contribution narrowly, and therefore credibly: a component must expose a consequential dependency, correct an inference, or change a decision. Producing additional distinctions that change nothing may still serve understanding (9.3), but it does not count as evidence that the framework outperforms a simpler inquiry, and the entry insists that the simpler inquiry's equal successes be recorded with the same care as CTP's wins. Time, duplicated effort, and false leads enter the ledger because a method that is right at prohibitive cost, or right after generating three expensive detours, has a different value than its conclusions suggest. Revisiting predictions after implementation closes the loop that most methodological advocacy leaves open. The revision rules then convert findings into architecture: split, merge, or add only on repeated patterns, and preserve the prompting problem so future editors can tell whether a change solved it or merely renamed it.

Decision points and alternatives.  Designing such a test forces choices the entry leaves to the tester. Which established approach is the fair comparator for this problem class? How are reviewers kept genuinely blind when CTP's vocabulary may betray it? And what counts as the same time when one method front-loads constitution and the other front-loads data? Alternatives include retrospective case comparison and practitioner diaries, both cheaper and both weaker, since hindsight flatters whichever method the diarist favors. The entry's stance is that weak evidence may guide local practice but cannot support claims that CTP improves judgment. Those claims require the comparative design, or something of comparable strength, as 9.11 specifies for one narrow question.

**Conditions for revision.**  If blind reviewers find no difference in defects, or find CTP accounts longer without fewer omissions, the warranted conclusion is that the framework adds cost without demonstrated benefit for those problems — a result the entry explicitly makes recordable. If gains concentrate in particular components, the architecture should shrink toward them or teach them first. If a recurring omission resists correction within existing components, supplementation under 9.4 is triggered. Each outcome revises either the framework or the claims made for it; none leaves both untouched, which is the point.

**Lessons for practice.**  Any team with a house method can run a scaled version: paired analysts, one shared case, blind defect-hunting, a cost ledger, and pre-stated revision rules. The transferable habit is recording false leads and equal successes by simpler means, the entries advocacy usually omits. Preserve the prompting problem for every change to a playbook, template, or review protocol, so the change remains contestable.

Limits.  Blindness is imperfect when methods have recognizable styles, and defect-counting favors problems where defects are enumerable over interpretive ones where quality is fidelity to meaning — the gap the external challenge in 9.11 tries to close. The entry also cannot settle how much evidence suffices to revise a framework used by people who did not run the test. That remains a judgment, and claims should be scoped to the tasks and populations actually examined.
