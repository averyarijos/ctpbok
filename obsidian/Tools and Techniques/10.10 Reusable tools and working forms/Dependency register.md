---
title: "Dependency register"
type: "form"
version: "1.4"
parent: "[[Tools and Techniques/10.10 Reusable tools and working forms/10.10 Reusable tools and working forms]]"
tags: [ctpbok, ctpbok/form]
source: "CTPBOK Reference Edition v1.4"
date: 2026-12-25
---

[[00 Start Here|CTPBOK]] › [[Tools and Techniques/10.0 Tools and techniques for thinking and analysis]] › [[Tools and Techniques/10.10 Reusable tools and working forms/10.10 Reusable tools and working forms]] › [[Guide/01 Contents]]

# Dependency register

[[Worksheets/Dependency register worksheet|Open the blank worksheet →]]

**Applies to.** 3.5, 4.4 and 7.2.

Instructions. In the blank worksheet, write one entry per dependency, using this three-sentence shape: “\[Party\] relies on \[provider\] for \[condition\] by \[time\] to perform \[activity\]. If it fails, \[effect\] begins after \[interval\]. The fallback takes \[time\] and requires \[authority\].” Then compare the tolerable interruption with the recovery time, and mark any fallback that depends on the same resource as the original provision.

**Purpose.** Arrangements fail at a reliance nobody wrote down: the one person holding the keys, the supplier whose lead time exceeds the buffer, or the approval only one office can grant. The register makes reliance explicit and temporal. It asks how long the dependent party can tolerate interruption, how quickly harm begins, and how long a fallback takes to stand up, including the authority to invoke it. Its decisive comparison is tolerable interruption against recovery time; when recovery exceeds tolerance, there is a known window of failure whatever average performance shows. The register serves 3.5, 4.4 (asymmetries of reliance), and 7.2. A register with no uncomfortable entries records the official chart, not real reliance.

### Fields

Each entry is one dependency in the prescribed three-sentence shape. The shape is discipline, not style: identical questions per entry make gaps comparable.

- Party. Name who relies — a specific team, role, or group, specific enough to judge whether they could tolerate interruption. “The project” relies on nothing. Parties relying differently on one provision get separate entries, because their tolerances differ.

- Provider. Name who or what actually supplies the condition: a person, team, vendor, system, or natural process. Name the real provider, not the accountable manager; if provision depends on one volunteer's car, that volunteer and car are the provider.

- Condition. State what must observably hold or fail, with quantity and quality where they matter: “40 kg of rice, dry and bagged,” not “supplies.”

- By \[time\]. Give the deadline or rhythm. Without a time, no comparison with recovery time is possible — and that comparison is the register's point.

- Activity. State what the party performs with the condition, and for whom. This connects reliance to purpose; without it, a reader cannot tell inconvenience from harm.

- Effect and interval. State what goes wrong if the condition fails, after what interval, and who bears it — often not the party in sentence one. If it has never failed and the effect is unknown, say so; an untested dependency is a finding.

- Fallback, time, and authority. State what would be done instead, how long it takes from decision to working provision, and whose authority — spending, access, or consent — invoking it requires. A fallback needing permission from someone unreachable at the relevant hour has a recovery time measured in that unreachability. If none exists, write “no fallback” in full; it is often the register's most important line.

- Tolerable interruption versus recovery time. Record both numbers, not just the verdict, so later readers can see the margin and how sensitive it is to assumptions.

- Shared-resource mark. Flag fallbacks that depend on the same person, supplier, infrastructure, or authority as the original provision. They fail in exactly the scenarios where they are needed, and unmarked they report false redundancy. Source entries from people who would notice failure and from observed workarounds, since a workaround in use is a dependency already failing quietly. Label estimates with their basis, and record unknown recovery as unknown, never as the provider's promised time, which measures intention rather than recovery.

### Worked example

A neighborhood food distribution runs on Saturday mornings from a borrowed hall. Entry 1 reads: “The distribution team relies on the hall caretaker for unlocking and heating by 08:00 Saturdays to set up before doors at 10:00. If it fails, setup cannot begin and the queue forms outside from about 09:30. The fallback — the team's own keyholder, agreed with the hall — takes 30 minutes and requires no further authority.” The tolerable interruption is about 90 minutes and recovery is 30, so the margin is adequate. But because the fallback depends on the same hall, it covers caretaker absence, not hall unavailability — and that is marked. Entry 2 reads: “The team relies on a single wholesale supplier for fresh produce by Friday 16:00 to pack boxes Saturday. If it fails, boxes go out without fresh items; the effect on households begins at collection. The fallback — buying retail — takes half a day and requires the treasurer's spending authority; the treasurer is unreachable on Saturdays.” Here tolerance on Saturday is effectively zero, and the authority gap, not money, is what binds. The register thus locates a fixable failure — pre-authorized spending, or a Friday check — that Saturday effort cannot repair: a named window of failure with an owner, not a risk score.

Common misuse and failure modes. In org-chart transcription, entries mirror formal responsibilities while real reliance runs through informal holders of keys, passwords, and relationships; ask “who would you call at 07:00 if this failed?” and register that answer. In fallback fiction, the fallback is untried or unfunded, or needs ungranted authority, so record its last-tested date or mark it “untested.” In average-time comfort, mean delivery time is compared with tolerance when the harm lives in the tail, so use a bad-but-plausible time, labeled as such. In symmetry blindness, the register records that A relies on B without noting that B does not rely on A, hiding the asymmetry 4.4 exposes, so note where the provider can withdraw at low cost to itself. And in the blame list, providers are faulted rather than margins redesigned. A flagged tension: one sentence per dependency compresses conditional reliance (“if the hall is unavailable and it is raining…”). Keep the sentence, but attach a note where branching changes recovery time.

Handoff rules. A completed register licenses claims about where an arrangement is fragile, how large its margins are, and which fallback is illusory. It does not license claims that the arrangement is efficient, fair, or worth continuing; a robust dependency can still be unjust, and that judgment belongs to critical interrogation and evaluation. Hand it to whoever holds authority over the margins, not only to the team suffering the failures. Reopen the inquiry when a provider or authority changes, when a fallback is invoked for real, when tolerance changes, or periodically — because dependencies drift as people leave.

Completion check. Does every entry name the party, provider, condition, time, and activity, the effect with its interval, and the fallback with its time and authority — or state that no fallback exists? Is the tolerance-versus-recovery comparison given in numbers? Are shared-resource fallbacks marked? And would the person receiving the 07:00 call recognize their real situation? A register that makes nobody uncomfortable is a prompt to look again, not reassurance.

---

← [[Tools and Techniques/10.10 Reusable tools and working forms/Evidence record|Previous: Evidence record]] · [[00 Start Here|CTPBOK home]] · [[Tools and Techniques/10.10 Reusable tools and working forms/Alternative design matrix|Next: Alternative design matrix]] →
