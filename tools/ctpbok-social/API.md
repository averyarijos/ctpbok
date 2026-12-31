# API contract (v1.0)
All responses JSON except static assets and OAuth redirects. Error shape: {"error":"message"}. HTTP 400 validation, 401 sign-in, 403 denied, 404 not found/hidden, 409 invalid transition, 413 oversized, 429 rate limited, 500 generic service error. No CORS. All writes POST same-origin application/json. Session cookie supplied automatically. GET /auth/login starts OAuth; GET /auth/callback completes it. POST /api/logout terminates current session. No client-supplied role accepted.

GET /api/state?module=Activity|Discourse|Community|Collaboration|Contributions|Peer%20Review|Collections|Governance&offset=0 returns records, offset, more, me (or null), scoped collections/people/follows/memberships/notifications; Governance adds open reports and audit and is moderator only. GET /api/record?id=UUID returns a readable record or 404. GET /api/export is signed-in user's own export.
POST /api/command body {action,...fields} returns {ok:true} or {x:UUID}. All commands require authenticated non-suspended user.

| action | body fields beyond action | scope |
|---|---|---|
| profile | name,bio,interests,discipline,visible:boolean | own |
| thread | title,body,category,source,version,anchor? | new pending |
| reply | id (thread),body | approved open thread; pending |
| group | title,body,category | new pending |
| join/leave | id (group) | approved group; owner cannot leave |
| note | id (group),body,category | member; pending |
| contribution | title,body,category,source | new private draft |
| submit | id | owner draft -> pending screening |
| revise | id,title,body | owner draft/revise -> draft; prior revision saved |
| review | id,body,category,logic,evidence,scope | independent reviewer, open contribution |
| follow/unfollow | id (profile) | own follow edges |
| collection | title | own private list |
| save/unsave | id (collection),target (readable record ID or corpus URL) | own collection |
| withdraw | id | own record -> hidden |
| report | id,reason | readable other record |
| read-notifications | none | own |
| moderate | id,status,reason | moderator only; audit and notification |
| resolve-report | id,reason | moderator only; audit |
| suspend | id,suspend:boolean,reason | moderator only; revokes sessions; self barred |
| arr | id (thread),title,body,category | moderator only; private draft |

Records share a typed relational table; child references constrain replies/reviews/notes to parent visibility. Moderation does not change the reference corpus. Reports and audit are never public. Public profile visibility does not retract previously approved posts; withdrawal hides a record and its descendants from ordinary public access.

## Workspace (versioned inquiry API; review baseline)

The same Worker session, exact origin and JSON content type apply. All
inquiries are private by default; Social moderator privileges are not an
inquiry role. The user must be authenticated and not suspended.
No bearer token or client-supplied role/identity is accepted.

### Read

- `GET /api/workspace?offset=0`: own/shared inquiry summaries, current
  profile ID/name/login, pagination. Maximum 50 per page.
- `GET /api/workspace?id=UUID`: inquiry ID, owner, effective role, current
  version, document, latest history metadata, history pagination; owner-only
  membership and access audit.
- `GET /api/workspace?id=UUID&history_offset=50`: additional history metadata.
- `GET /api/workspace?id=UUID&version=N`: authorized immutable snapshot.
- `GET /api/workspace?id=UUID&export=1`: portable package with current
  document, most recent history metadata and owner-only recent legacy history.
  Download specific version documents separately.

### Write

POST `/api/workspace` — all modifications except membership and new-inquiry
operations use current `id`, integer `base_version`, and optional `reason`.
Concurrent updates return 409 rather than overwrite. Success is
`{id,version}` for document writes or `{ok:true}` for membership changes.

| action | body | authorization |
|---|---|---|
| create | title, constitution? | registered user |
| import | package: {format:"ctpbok-inquiry-package",schema:1,document} | registered user, new private copy |
| duplicate | id, title? | authorized reader, new private copy |
| constitution | id,base_version,title,constitution,status | owner/editor |
| entry-add | id,base_version,type,title,data | owner/editor; reviewer comments/validation only |
| entry-update | id,base_version,entry_id,title,data | owner/editor; reviewer own comments/validation only |
| entry-remove | id,base_version,entry_id | owner/editor; reviewer own comments/validation only; related edges removed, evaluations protected |
| link-add | id,base_version,from,to,relation,description? | owner/editor; endpoints must be in same inquiry |
| link-remove | id,base_version,link_id | owner/editor |
| restore | id,base_version,restore_version | owner; creates new snapshot |
| invite | id,user_id (existing immutable profile ID),role | owner only |
| revoke | id,user_id | owner only |

`workspace-model.mjs` defines the precise version-1 JSON data shape,
per-type fields, enums, maximum field sizes and relation semantics. The
frontend and server distinguish user content, AI-imported content, legacy
content and imported copies. The registry is pinned to 143 verified IDs,
not incoming claimed operation names. Link and evaluation references are
validated inside an inquiry. Source text is always rendered as text, never
as HTML. 401 unauthenticated, 403 role/origin denied, 404 hidden or not
found, 409 stale version or invalid transition, 413 size limit, 429 rate
limit. A successful save only indicates persistence, not intellectual
validity. See `docs/ctpbok-workspace.md` for release constraints.
