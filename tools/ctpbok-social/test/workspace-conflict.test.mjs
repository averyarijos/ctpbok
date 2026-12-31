import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveWorkspaceWorkerConflict} from '../../resolve_workspace_worker_conflict.mjs';

const head = `async function callback(req,env){return 'old OAuth';}
async function state(env,u,kind,offset){return {Workspace:[],inquiries:true}}
case 'inquiry-create':`;
const base = `async function callback(req,env){return 'updated OAuth';}
async function state(env,u,kind,offset){return {Community:[]}}`;

test('keeps main OAuth callback and Workspace inquiry implementation', () => {
  const resolved = resolveWorkspaceWorkerConflict(head, base);
  assert.match(resolved, /return 'updated OAuth'/);
  assert.match(resolved, /Workspace:\[\],inquiries:true/);
  assert.match(resolved, /case 'inquiry-create':/);
  assert.doesNotMatch(resolved, /old OAuth/);
  assert.doesNotMatch(resolved, /Community:\[\]/);
});

test('rejects unexpected file structures instead of choosing a side', () => {
  assert.throws(() => resolveWorkspaceWorkerConflict(head.replace('Workspace:[]', 'Collections:[]'), base), /Workspace changes are missing/);
  assert.throws(() => resolveWorkspaceWorkerConflict(head, base.replace('async function callback', 'function callback')), /Unexpected base callback structure/);
});
