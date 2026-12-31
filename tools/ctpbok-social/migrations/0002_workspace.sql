CREATE TABLE inquiries(
  id TEXT PRIMARY KEY,
  owner TEXT NOT NULL REFERENCES profiles(id),
  title TEXT NOT NULL,
  constitution TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'active'
    CHECK(status IN('active','archived','closed')),
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);

CREATE TABLE inquiry_operations(
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  operation_id TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'selected'
    CHECK(status IN('selected','running','completed','skipped','discontinued')),
  artifact TEXT NOT NULL DEFAULT '',
  updated INTEGER NOT NULL
);

CREATE TABLE inquiry_evidence(
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  citation TEXT NOT NULL,
  claim TEXT NOT NULL,
  uncertainty TEXT NOT NULL DEFAULT '',
  warrant TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'unverified'
    CHECK(status IN('unverified','reviewed','verified','contradicted')),
  updated INTEGER NOT NULL
);

CREATE TABLE inquiry_artifacts(
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);

CREATE TABLE inquiry_revisions(
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  owner TEXT NOT NULL REFERENCES profiles(id),
  snapshot TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL
);

CREATE INDEX inquiries_owner ON inquiries(owner,updated DESC);
CREATE INDEX inquiry_operations_inquiry ON inquiry_operations(inquiry_id,updated DESC);
CREATE INDEX inquiry_evidence_inquiry ON inquiry_evidence(inquiry_id,updated DESC);
CREATE INDEX inquiry_artifacts_inquiry ON inquiry_artifacts(inquiry_id,updated DESC);
CREATE INDEX inquiry_revisions_inquiry ON inquiry_revisions(inquiry_id,created DESC);
