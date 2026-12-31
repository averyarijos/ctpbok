# CTPBOK Workspace vertical slice

The first implementable Workspace slice is provided by
`tools/ctpbok-social/`. It is not a claim of production readiness and is not
deployed by this repository.

## Implemented

- Private inquiries owned by an authenticated GitHub profile
- Inquiry title, constitution, status, and revision snapshot
- Traceable selections of the 143-operation CTPBOK registry
- Evidence records for citation, claim, uncertainty, warrant, and status
- Analytical artifact records
- JSON export of inquiry, operation, evidence, artifact, and revision data
- Server-side owner checks and existing account/rate-limit controls

## Persistence

`migrations/0002_workspace.sql` adds the inquiry tables. Apply migrations only
in an explicitly authorized development environment. The existing Social
authentication and D1 session model is reused.

## Registry provenance

The public Workspace loads `operations.json`, generated from the repository's
authoritative operation-search asset. Operation contracts remain provisional
where the registry marks them provisional. Selecting or recording an operation
does not assert methodological validity or authorial approval.

## Not yet implemented

This slice does not yet provide collaboration permissions, knowledge-canvas
editing, possibility or decision workspaces, interactive traceability graphs,
offline IndexedDB synchronization, PDF generation, or automated conflict
resolution. Those surfaces require separate review and implementation.
