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
