# Architectural Remediation Register maintenance

The source of operational truth is `_data/remediation.json`. Sections 12 and 13 remain the intellectual source; no copied criticism text is maintained here. The web page renders this file in Jekyll without a live API, so it remains usable offline when cached and without JavaScript. JavaScript only enhances search/filter/order and deep links.

## Workflow
1. Report a criticism in an issue using the optional architectural-remediation form. Link the existing ARR ID, or propose a new package. Do not treat opening an issue as approval.
2. Triage: confirm source, score, prerequisite, requirements, acceptance, prospective RACI-V, decision/review dates; review weights and retain dissent. Update source references if the corpus changes. Authorial authorization is distinct from independent verification.
3. Use implementation PRs and evidence records. Record issue/PR numbers in data; a merge does not mean verified remediation. Only publish a disposition after the governing decision and adequate evidence. Keep blocked, rejected and deferred records, with reasons and reopening triggers.
4. Additions to §12.11 must be mapped: exactly one primary package per tradition criticism; cross-cutting/R-items may map multiply. Validation derives coverage from the actual corpus anchors.
5. Recalculate scores and the dependency queue after changes. Validate with `python3 tools/validate_remediation.py`. Run Jekyll and `python3 tools/validate_remediation.py --built _site` for link/asset validation; CI runs browser checks. Never override prerequisites because a score is high.
6. Use the existing Pages deployment workflow only after review and approval. No database or paid service is required; GitHub hosting limits and human research/review costs remain real.

The initial priority model and functional roles are provisional; no issue assignee or external reviewer is appointed by this implementation. This project does not imply licensing or professional accreditation.
