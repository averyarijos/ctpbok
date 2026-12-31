# CTPBOK Workspace v1.0 — engineering review baseline

**Status: release candidate implementation; not authorized for production deployment.**
This extends the existing merged vertical slice, rather than creating a second
identity system or another hosted service. The application runs at
`/workspace/` within the existing Social Worker after the migration and
approved release. This change does **not** deploy, provision, change the live
site, or modify corpus text, search, MCP, PWA, or ARR records.

## 1. Baseline and methodological boundaries

Inspected the live CTPBOK on 2026-12-31: homepage (8 domains, 64 components,
143 operations), Computational Reference, Model Context Protocol page, and
Architectural Remediation Register. The latter distinguishes proposed work from
independent verification and has relevant unresolved packages ARR-08, ARR-09,
ARR-10, ARR-11, ARR-16, ARR-17 and ARR-18. This implementation must not be
counted as resolution of those packages.

Repository baseline: `62885fbfd2b45a8fba3787d84c2d26840b44c876` (main).
The requested `development/ctpbok-social-v1` branch was not present in the
branch list at inspection. The merged Social backend and Workspace vertical
slice were present under `tools/ctpbok-social/`; the new work reuses these.

Relevant reference: §2 (constitution of inquiry), §3 (actuality), §4 (critical
interrogation), §5 (possibility), §6 (evaluation), §7 (intervention), §8
(meta-methodological integration), §10 (working forms), §12 (constitutive
reconfiguration), §13.8 (inquiry as architectural object), §13.11 (validation).
The registry is the repository's explicitly provisional v3.0 development
representation of source-edition 2.0 records. Every operation's source path,
baseline commit, line bounds, status, definition, purpose, inputs, procedure,
tools, outputs, failures, limits, review/closure and provisional relationship
fields are included. The user interface points to the current web article
via operation-search metadata; the detail record identifies its actual prior
source edition and baseline. No invented dependencies are added; null is
unclassified, not impossible.

No sequence is mandatory. Users can repeat, skip, discontinue, replace, or
select operations at will. State “completed” and evidence “verified” are
user-recorded assertions, not automatic determinations of epistemic validity.
Comparative alternatives, conflicting evidence, judgments, minority accounts,
limitations, and reopening conditions coexist. AI artifact import does not
equate to formal execution of an operation. The application model, generic
forms, relationship labels, collaboration roles, and revision controls are
**implementation proposals**, not author-approved alterations of the corpus.

## 2. Architecture and data model

```
Browser | /workspace/ (HTML, CSS, ES module)
  -> same-origin /api/workspace (GET and POST, JSON)
  -> existing Worker request envelope, GitHub OAuth, session + rate limit
  -> workspace.mjs: access check, persistence, command handling
  -> workspace-model.mjs: structural validation, change operations
  -> existing Cloudflare D1 database
       profiles/sessions ──> inquiries ──> workspace_documents
                                   ├────> workspace_history
                                   ├────> workspace_members
                                   └────> workspace_access_log
  -> existing legacy inquiry tables retained and promoted on explicit save
  -> /operations.json + versioned /workspace/registry/domain-{1..8}.json
  -> optional user-initiated JSON/Markdown/CSV/print export
  -> optional Social contribution command (explicit draft-only transfer)
```

The reference corpus is publicly readable and remains independent. User
inquiries are separate persistent records, private by default. No new
service, database, OAuth application, paid API, or package runtime dependency
is required; the development tools are not part of the Worker bundle.

* `inquiries`: existing inquiry ID, owner, display title, status, constitution,
  timestamps; title/status/constitution projection updated transactionally.
* `workspace_documents`: one versioned, bounded JSON aggregate per inquiry;
  constitution, heterogeneous typed entries, links, schema and corpus provenance.
* `workspace_history`: append-only snapshot per committed version, actor,
  reason and UTC millisecond timestamp. D1 triggers atomically capture history.
* `workspace_members`: explicit per-inquiry viewer/reviewer/editor role and
  verified existing profile ID. The owner is implicit, never assignable.
* `workspace_access_log`: explicit invitations, changes and revocations.
* Legacy `inquiry_operations`, `inquiry_evidence`, `inquiry_artifacts`,
  and `inquiry_revisions` are kept. Old data is projected into the new model
  upon first explicit save; unknown additional constitution fields become
  a preserved JSON artifact. Prior legacy revision snapshots remain exportable.
  Late legacy writes are rejected after promotion. Compare legacy counts and
  constitution at promotion to avoid racing a stale client.

Document updates require the exact current version; writes also recheck
permission in the atomic SQL update. A stale client receives HTTP 409 and
keeps its unsaved form for user-controlled reconciliation. No silent automatic
merge. No private inquiry is sent to an AI service or cached offline. The
reference's separate PWA remains intact. The local browser theme is the only
Workspace setting stored locally.

Limits: 250 entries, 600 traceability links, 512 KB serialized inquiry,
550 KB request/import, 25 collaborators, 30 writes/minute/account,
50 inquiries/page and 50 revision metadata records/page. The aggregate
design optimizes transactional coherence for small-to-medium research work;
large-scale inquiry or high-frequency coediting requires a normalized event
store and quota study, not arbitrary removal of limits.

## 3. Functional requirements and traceability

| Req | Module / capability | Implementation / acceptance |
|---|---|---|
| FR-01 | Inquiry manager | Create/duplicate/archive/resume; list, find, reopen; model/integration/browser suites |
| FR-02 | Constitution | Ten open-ended fields; status, autosave, version conflict; browser harness |
| FR-03 | Method configuration | Search all 143 operations; repeatable selections and justified status; registry test |
| FR-04 | Operation workspace | Editable ID, inputs, procedure, output, limitations, status; vertical slice test |
| FR-05 | Evidence register | Citation, claim/observation, provenance, uncertainty, warrant, recorded review status; vertical slice |
| FR-06 | Knowledge canvas | Interactive graph, concept entries, typed edges and accessible node list; browser harness |
| FR-07 | Possibility space | Alternatives, counterfactuals, conditions, constraints, feasibility and uncertainty; model test |
| FR-08 | Decision workspace | Criteria, qualitative/scored evaluations, alternative × criterion matrix, judgment, reopening; integration/browser test |
| FR-09 | Notebook | Notes, conclusions, limitations, hypotheses, evidence links; persistence |
| FR-10 | Traceability | Typed directed relations; intra-inquiry endpoint validation; restrict deletion of referenced alternatives/criteria |
| FR-11 | Collaboration | Explicit profile-ID sharing; viewer/reviewer/editor permissions; independent comments and reviews; authorization test |
| FR-12 | Validation | Omission/adversarial review, limitations and architectural issue records; reviewer permission test |
| FR-13 | Artifacts | Typed records, import, revision history and restoration; JSON/Markdown/CSV/print, optional AI artifacts |
| FR-14 | Dashboard | Record counts, unresolved evidence/status indicators and reopening conditions; no epistemic readiness score |
| FR-15 | AI interoperability | JSON inquiry/operation context, optional AI records and review provenance; separate read-only MCP reference link |
| FR-16 | Governance | Explicit user-selected Social draft transfer; source corpus/ARR immutable; existing moderator ID preserved |
| FR-17 | Data portability | Authorized JSON package plus history metadata, version snapshot downloads, Markdown, formula-injection-safe CSV and print |
| NFR-01 | Security | Existing hashed, expiring session; same-origin JSON write checks; role checks; no moderator override; integration tests |
| NFR-02 | Integrity | Optimistic concurrency, transactionally immutable revisions, stale legacy write guard; concurrency tests |
| NFR-03 | Accessibility | Semantic controls, labelled fields, focus, keyboard command palette, equivalent graph node list; browser/axe harness |
| NFR-04 | Responsiveness | Desktop three panes, tablet/mobile breakpoints, light/dark theme, no forced animation; responsive browser harness |
| NFR-05 | Cost | Existing Worker, D1 and OAuth, no paid APIs; bounded data and requests; free-tier capacity subject to provider limits |
| NFR-06 | Maintainability | Separate model, API service, static UI, registry generator, additive migration, automated review workflow |
| NFR-07 | Deployability | No deploy in PR; dev-only Worker/D1 test, backup, staged release and rollback procedure below |

## 4. Security threat model

Assets: private inquiry text, evidence citations, authentication/session data,
membership roles, review provenance, versions, authoritative reference integrity.
Trust boundaries: browser, existing GitHub authentication, Worker, D1,
public reference, explicitly authorized external exports and Social submissions.

| Threat | Mitigation | Residual risk / release check |
|---|---|---|
| IDOR and moderator overreach | Separate authorization requires owner or explicit membership. No inherited Social moderator privilege. Check reads, exports, version reads and writes. | Independently review routes and deployment binding. Cloudflare/account administrators can still access D1 with provider privileges. |
| Forged identity/role | Verified immutable GitHub account ID and server session; ignore client author/role; reviewer can modify only their own comment/validation | Live GitHub OAuth and cookie configuration must be retested with test accounts. |
| CSRF/session theft | Exact origin, JSON-only write, HttpOnly Secure SameSite cookies, session hash, expiry/revocation inherited. | Review existing OAuth implementation and provider configuration. |
| XSS and injection | User text rendered via textContent; parameterized D1 queries, restricted fields/IDs/enums; static asset CSP. CSV defangs spreadsheet formulas. | Independent XSS/injection review; exported Markdown may be interpreted differently by third-party tools. |
| Concurrent overwrite | Optimistic version compare-and-set; role recheck; atomic trigger snapshots. Stale edits explicitly rejected. | Network loss after commit can produce uncertain outcome; reload and compare version before retry. No offline sync or automatic merge. |
| Resource exhaustion | Size, entry, edge, member, rate limits, paginated list & history; bounded graph display. | Read abuse, large historical accumulation, D1 quotas and operational alarms remain release checks. |
| Confidentiality after sharing | Private by default; owner explicitly adds trusted IDs; all history visible to collaborators; revocation denies new access; audit of membership. | Past downloaded exports cannot be revoked; no encryption beyond provider storage and transport. Share only intended content. |
| AI or provenance laundering | Imported identities not verified; AI origin retained; explicit human-review record; version actor retained. | No automated claim/citation verification; human assessment required. |
| Unauthorized reference change | No corpus mutation path. Social draft requires specific title/source/body; author approval remains separate; ARR not changed. | Published/in-review Social material is governed by existing Social permissions; copied draft text is no longer private Workspace data. |

Workspace moderators cannot read an inquiry merely because they moderate
Social. Provider-level database administrators have infrastructure access;
this version does not claim end-to-end confidentiality or cryptographic
protection from infrastructure operators. Sharing includes existing history;
only people trusted to view it should receive access. Imported/copy records
receive new IDs and importing actor as unverified provenance, preserving
AI origin. Retain the original export for attribution. Inquiries retain
history, including removed entries. No destructive deletion/purge UX is
included; data erasure, retention, account deletion and legal/privacy
review remain release requirements.

## 5. Reproducible development and QA

Use Node 24, npm and a non-production checkout. From `tools/ctpbok-social`:

```sh
npm install --ignore-scripts
npm run build:registry
npm test
npx playwright install --with-deps chromium
npm run test:browser
```

The registry builder reads actual `data/v3.0-dev/operations/*.json`, checks
143 unique operations / 64 components / 8 domains, and writes domain chunks and
ID set. Review any registry changes against the corpus before committing.
`workspace-checks.yml` is a pull-request-only check workflow (and manual
dispatch), with no deployment step.

**Executed review evidence:** 14 tests passed in Node 24 using SQLite and a
D1-shaped adapter, including 5 Social regression tests, 2 conflict-resolver
regression tests, and 7 Workspace registry/model/API tests. The real Worker
request handler ran for API tests with actual migrations and fixture sessions.
Tests exercise privacy/moderator separation, role changes/revocation,
read/exports, operation/evidence/artifact persistence, linked records, revisions
and restore, failed stale writes, origin rejection, alternatives, AI provenance,
import/duplication and legacy promotion. JS syntax checks passed.
Registry counts reconciled directly against repository source records.

**Not verified locally:** browser binary was not installed at its configured
path; Chromium/axe execution and actual D1 runtime are outstanding.
The provided browser harness runs a real HTTP fixture of the Worker serving
the authored static frontend, uses fixture sessions, performs the complete
vertical slice, checks download bytes, command palette, interactive graph,
20 viewport/theme checks, and axe when installed. This does not simulate
authorized production OAuth, provider D1 limits, traffic, hostile concurrent
clients, independent penetration testing, or full manual assistive-technology
evaluation. The repository CI can execute the browser harness; check its
actual results, not merely workflow availability.

## 6. Staging, deployment and recovery

Do not execute on the current production configuration until the author
explicitly approves release. The existing `wrangler.toml` targets production;
**never use that configuration with `--remote` or deploy as part of review**.
Use a separate local configuration overriding APP_ORIGIN, D1 binding/name,
Worker name, and OAuth callback; use a separate approved staging resource if
real OAuth and remote D1 testing are authorized. Keep secrets in the provider
secret store, not Git or client assets.

1. Inspect production schema without mutating it; confirm migrations 0001/0002
   are applied and identify any independently deployed changes.
2. Export a protected backup of D1 and confirm it restores into a separate,
   access-restricted test database. Treat backups as private inquiry material;
   never commit them or expose them in CI logs. Verify record counts and sample
   hashes, note recovery point, responsible custodian and retention plan.
3. Apply 0003 locally first; run integration/Browser/axe tests,
   accessibility manual checks, load/latency/cost assessment and independent
   security verification. Validate actual Cloudflare D1 trigger/RETURNING
   behavior, migrations, GitHub OAuth callback, origin, cookie and asset routing.
4. Verify the project's zero recurring-cost requirement against actual current
   Cloudflare plan limits and usage, including full revision storage and query
   quotas, rate-limit behavior, GitHub Actions usage, and backup costs. No
   additional service is introduced; ongoing provider limits are not guaranteed.
5. Only after an explicit release decision, apply the additive migration to
   the authorized target D1, deploy the reviewed Worker/assets and perform
   sign-in, permission, persistence, export and regression smoke tests.
6. If release fails, roll back Worker code to the tested previous deployment
   while preserving database tables and backups. Do not drop new tables or
   silently downgrade promoted data. The earlier Social UI does not understand
   upgraded documents; route affected users to export/recovery or forward-fix
   rather than accepting legacy writes. The migration guard remains active.
7. Recovery: restore backup to isolated database, verify integrity and
   membership, reconcile newer version snapshots with affected owners and
   authorize recovery point. Never overwrite the only surviving database or
   auto-resolve diverging intellectual work.

## 7. Remaining release blockers and next decisions

- Browser/axe and actual Cloudflare staging acceptance (including mobile
  assistive technologies, keyboard focus, performance measurements and OAuth).
- Independent security and privacy review; user-controlled permanent erasure,
  retention, abuse controls for sharing, and safe backup/restore drill.
- Actual free-tier usage, read-side abuse control and growth/quotas for full
  document history; current approach is bounded per version, not total history.
- Rich canvas layout (drag/zoom/spatial positions), operational notifications,
  threaded record comments, fine-grained artifact ACLs, independent concurrent
  editing and offline synchronization are not implemented. The current graph
  provides selectable nodes, typed edges and a keyboard-accessible list.
- No direct AI calls, hosted MCP endpoint, verified automated intellectual
  execution, or semantic citation verification. The current JSON context is
  a portable interface for externally chosen tools; review remains human.
- Restoring or exporting all old versions requires individual version retrieval;
  package includes current document and latest history metadata, not every
  historical document. No binary attachments; the artifact model is text.
- Complete site-wide Jekyll regression was not performed locally; no Jekyll
  corpus/search/PWA/ARR/MCP paths were changed. Confirm existing CI and smoke
  tests before approval.
- Review the forms for cognitive cost and adequacy through a comparative
  validation study against real research/analysis work. A working software
  system does not itself validate the CTPBOK methodology or resolve ARR items.

The proposed review baseline is functionally broad and locally integration-
tested, but not production-certified. Approval of a PR is distinct from
deployment authorization and independent methodological validation.
