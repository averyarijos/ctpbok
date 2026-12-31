# CTPBOK Social v1.0 — release candidate

An isolated Cloudflare Workers + D1 service derived from Social Prototype v0.2. The existing Jekyll site excludes the repository's tools directory; no corpus, navigation, publish workflow, PWA or search changes are included. No infrastructure has been provisioned.

## Components
| Component | Persistent behavior |
| --- | --- |
| Social Core | GitHub login, logout, identity, private/public directory profile, notifications, data export |
| Activity | Latest readable records and status |
| Discourse | Section URL, corpus version/commit and optional exact passage, moderated threads and replies |
| Community | Profiles and following |
| Collaboration | Moderated inquiry groups, membership, six distinct note categories (including minority accounts) |
| Contributions | Draft, submit for screening, revision, review, publication, withdrawal |
| Peer Review | Independent reviews with logic/evidence/scope criteria and recommendation |
| Collections | Private lists of corpus or social references |
| Governance | Single moderator, approve/hide/resolve, reports, suspension, audit, private ARR drafts |

The authoritative corpus stays distinct from community contributions. Section 8.6's collective-inquiry emphasis informs independent observations and minority accounts. The four preloaded excerpts are versioned snapshots carried from the prototype, not necessarily the current text. Any article URL can be entered with a version; manually entered references and quotes are not automatically verified against the current corpus. ARR escalation creates a private draft with source provenance, never a live register edit.

## Why Workers + D1
GitHub Pages cannot securely perform server-side auth or relational writes; GitHub Discussions would couple all participants and moderation to repository permissions. A single Worker plus D1 fits the current static corpus and avoids a separate server. Cloudflare currently documents 100,000 Worker requests/day, 5 million D1 rows read/day, 100,000 rows written/day, 500 MB per free database, and seven days D1 Time Travel on free. Confirm current limits before enabling; zero recurring cost is conditional on staying on free plans and quotas. Do not upgrade or attach paid services. A free Workers hostname avoids extra domain costs; existing domain renewal is separate.

Sources: https://developers.cloudflare.com/workers/platform/limits/ ; https://developers.cloudflare.com/d1/platform/limits/ ; https://developers.cloudflare.com/d1/reference/time-travel/ ; https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps

## Install and test
Node 24 recommended. From this directory `npm install`, `npm test`, `npm run migrate:local`, `npm run dev`. Tests use Node's real in-memory SQLite plus a D1 adapter, exercise the Worker HTTP entrypoint, and use seeded test-only sessions; no simulated identities in the deployed app. For local interactive integration configure APP_ORIGIN to the exact dev origin and an OAuth app whose callback matches. Secure cookies require HTTPS in deployment (localhost behavior is browser dependent). Do not relax cookie security for production.

## Deployment gate — do not perform without explicit approval
1. Create a free Cloudflare Workers account/project and D1 database: `npx wrangler d1 create ctpbok-social`. Set its returned ID in wrangler.toml. Check free plan quotas.
2. Choose exact final HTTPS origin (workers.dev or approved custom subdomain); edit APP_ORIGIN. Create a GitHub OAuth App owned by the site owner, with homepage that origin and callback `<origin>/auth/callback`. Enter public client ID in wrangler.toml. Store secret with `npx wrangler secret put GITHUB_CLIENT_SECRET` only at approved deployment time. Never commit the secret.
3. Apply migration locally and test; create a separate staging database for end-to-end OAuth, then verify both the real owner account and an unrelated account. Conduct accessibility, mobile, browser, concurrency, abuse and security review.
4. After authorization, `npx wrangler d1 migrations apply DB --remote`, then `npx wrangler deploy`. Verify actual OAuth callback, session expiry, role gating, anonymous read, pending publication, private records and reports, and quota telemetry. Do not enable production corpus links until acceptance.
5. If a release fails, disable public route or roll back Worker deployment; database migrations are independent and must not be destructively rolled back without a verified backup.

## Authorization and privacy
GitHub's authenticated numeric account ID 240537893 alone grants moderation. The login name, display name, frontend state and submitted role are never consulted for authorization. OAuth state is one-use and PKCE-bound, tokens are not persisted, and session tokens are hashed in D1 with a seven-day absolute lifetime; cookies are Secure, HttpOnly, SameSite=Lax and host-only. Mutations require exact configured Origin and JSON; database queries are parameterized. Public new content is pending until moderated (contributions are screened before open peer review). Rate limits per account and login IP hash, body caps, constrained categories, reporting and suspension reduce spam; they do not eliminate abuse. No email scope requested. Directory opt-out and withdrawal do not delete prior content or audit history; users can request deletion from the moderator. No third-party trackers. Data export provides own profile, records, collections, follows and reports. GitHub IDs are public identifiers, not secrets. Records contain plaintext user submissions; tell readers not to post personal or confidential information.

## Backup and incident response
Before migrations and weekly, export D1 to a protected local file: `npx wrangler d1 export DB --remote --output=backup-YYYY-MM-DD.sql`. Export contains private content and security metadata; encrypt locally, restrict access, avoid GitHub/online sharing. Keep separate encrypted copies following a documented retention schedule. Practice restoring into a separate database via `wrangler d1 execute <recovery-db> --remote --file=backup.sql` (check current D1 export/import compatibility). Remove restored session and OAuth-flow rows before serving requests; invalidate sessions on compromise and rotate OAuth secret. Verify integrity, record counts, audit, permissions, and sample references before switching bindings. D1 Time Travel is useful within the free retention window; not a substitute for independent backups. Daily scheduled cleanup removes expired sessions/state and stale rate-limit buckets. Incident: disable writes/route, preserve evidence, investigate, notify affected users as appropriate, restore and reassess before reopening.

## Release blockers
- No Cloudflare runtime, actual OAuth credentials, deployed DB, domain, or real session exchange was configured or tested. SQLite tests do not establish deployed D1/Workers compatibility. No deployment or infrastructure charges.
- No independent penetration test, accessibility audit, or automated browser/E2E test; responsive CSS and accessible labels/native dialogs are implemented, not certified. Do not call this production-verified.
- No CAPTCHA/device reputation or distributed abuse mitigation; authenticated spam is queued and rate-limited. Large traffic can exhaust free quotas. Pagination is bounded; heavy usage requires query profiling and policy.
- Snapshot quote anchoring is manual/version-aware, not a corpus-wide live inline overlay or automatic cross-version reanchoring. Peer reviews are single per reviewer per contribution. Moderator audit is application-level, not tamper-evident. ARR drafts require separate author review/integration.
- User deletion and retention policy require operational procedures and legal/privacy review; self-service export, withdrawal and directory visibility are implemented. GitHub account recovery/compromise remains a dependency; enable MFA/passkeys for owner.

## Workspace review application

The additive Workspace extension is served at `/workspace/` on the same
Worker. See [engineering review and deployment gates](../../docs/ctpbok-workspace.md)
and [Workspace API](API.md#workspace-versioned-inquiry-api-review-baseline).
Migration `0003_workspace_documents.sql` must be applied **only in an
authorized development/staging database** during review. The configuration
in `wrangler.toml` names existing production resources; do not run remote
migration or deploy without explicit approval. No new service or AI API is
required. Run `npm test`, and after installing the Playwright browser,
`npm run test:browser`. Local tests exercise SQLite through a D1-shaped
adapter; staging must independently test actual D1 and OAuth behavior.
