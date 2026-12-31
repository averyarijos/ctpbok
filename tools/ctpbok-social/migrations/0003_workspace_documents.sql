-- Additive: preserve all v1 vertical-slice rows; promotion is on first explicit write.
-- An inquiry is still owned by the existing authenticated profile.
CREATE TABLE workspace_documents (
  inquiry_id TEXT PRIMARY KEY REFERENCES inquiries(id) ON DELETE CASCADE,
  version INTEGER NOT NULL CHECK(version >= 1),
  document TEXT NOT NULL CHECK(json_valid(document)),
  last_editor TEXT NOT NULL REFERENCES profiles(id),
  reason TEXT NOT NULL,
  updated INTEGER NOT NULL
);
CREATE TABLE workspace_members (
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK(role IN ('editor','reviewer','viewer')),
  invited_by TEXT NOT NULL REFERENCES profiles(id),
  created INTEGER NOT NULL,
  PRIMARY KEY(inquiry_id,user_id)
);
CREATE INDEX workspace_members_user ON workspace_members(user_id,inquiry_id);
CREATE TABLE workspace_history (
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  document TEXT NOT NULL CHECK(json_valid(document)),
  editor TEXT NOT NULL REFERENCES profiles(id),
  reason TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY(inquiry_id,version)
);
CREATE TABLE workspace_access_log (
  id TEXT PRIMARY KEY,
  inquiry_id TEXT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  actor TEXT NOT NULL REFERENCES profiles(id),
  target TEXT NOT NULL REFERENCES profiles(id),
  action TEXT NOT NULL CHECK(action IN ('editor','reviewer','viewer','revoked')),
  created INTEGER NOT NULL
);
CREATE INDEX workspace_access_log_inquiry ON workspace_access_log(inquiry_id,created DESC);
-- Immutable version snapshots and the inquiry list are updated in the same transaction.
CREATE TRIGGER workspace_version_insert AFTER INSERT ON workspace_documents
BEGIN
  INSERT INTO workspace_history VALUES(NEW.inquiry_id,NEW.version,NEW.document,NEW.last_editor,NEW.reason,NEW.updated);
  UPDATE inquiries SET title=json_extract(NEW.document,'$.title'),constitution=json_extract(NEW.document,'$.constitution'),status=json_extract(NEW.document,'$.status'),updated=CAST(NEW.updated/1000 AS INTEGER) WHERE id=NEW.inquiry_id;
END;
CREATE TRIGGER workspace_version_update AFTER UPDATE ON workspace_documents
WHEN NEW.version=OLD.version+1
BEGIN
  INSERT INTO workspace_history VALUES(NEW.inquiry_id,NEW.version,NEW.document,NEW.last_editor,NEW.reason,NEW.updated);
  UPDATE inquiries SET title=json_extract(NEW.document,'$.title'),constitution=json_extract(NEW.document,'$.constitution'),status=json_extract(NEW.document,'$.status'),updated=CAST(NEW.updated/1000 AS INTEGER) WHERE id=NEW.inquiry_id;
END;
-- Guard against direct updates that bypass the concurrency/version discipline.
CREATE TRIGGER workspace_version_guard BEFORE UPDATE ON workspace_documents
WHEN NEW.version<>OLD.version+1
BEGIN
  SELECT RAISE(ABORT,'workspace version must advance exactly once');
END;
-- Prevent late writes from the legacy UI after an inquiry has been promoted.
CREATE TRIGGER workspace_legacy_operation_guard BEFORE INSERT ON inquiry_operations
WHEN EXISTS(SELECT 1 FROM workspace_documents WHERE inquiry_id=NEW.inquiry_id)
BEGIN SELECT RAISE(ABORT,'use upgraded Workspace'); END;
CREATE TRIGGER workspace_legacy_evidence_guard BEFORE INSERT ON inquiry_evidence
WHEN EXISTS(SELECT 1 FROM workspace_documents WHERE inquiry_id=NEW.inquiry_id)
BEGIN SELECT RAISE(ABORT,'use upgraded Workspace'); END;
CREATE TRIGGER workspace_legacy_artifact_guard BEFORE INSERT ON inquiry_artifacts
WHEN EXISTS(SELECT 1 FROM workspace_documents WHERE inquiry_id=NEW.inquiry_id)
BEGIN SELECT RAISE(ABORT,'use upgraded Workspace'); END;
CREATE TRIGGER workspace_legacy_revision_guard BEFORE INSERT ON inquiry_revisions
WHEN EXISTS(SELECT 1 FROM workspace_documents WHERE inquiry_id=NEW.inquiry_id)
BEGIN SELECT RAISE(ABORT,'use upgraded Workspace'); END;
