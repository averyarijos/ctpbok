import {readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const CALLBACK = 'async function callback(req,env){';
const STATE = 'async function state(env,u,kind,offset){';

function extractRange(source, start, end, label) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end);
  if (startIndex < 0 || source.indexOf(start, startIndex + start.length) >= 0 ||
      endIndex <= startIndex || source.indexOf(end, endIndex + end.length) >= 0) {
    throw new Error(`Unexpected ${label} structure; refusing automatic resolution.`);
  }
  return {startIndex, endIndex, text: source.slice(startIndex, endIndex)};
}

export function resolveWorkspaceWorkerConflict(workspaceSource, baseSource) {
  if (!workspaceSource.includes("case 'inquiry-create':") ||
      !workspaceSource.includes("Workspace:[]")) {
    throw new Error('Workspace changes are missing; refusing automatic resolution.');
  }

  const workspace = extractRange(workspaceSource, CALLBACK, STATE, 'Workspace callback');
  const base = extractRange(baseSource, CALLBACK, STATE, 'base callback');

  return workspaceSource.slice(0, workspace.startIndex) +
    base.text +
    workspaceSource.slice(workspace.endIndex);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [workspacePath, basePath, outputPath] = process.argv.slice(2);
  if (!workspacePath || !basePath || !outputPath) {
    throw new Error('Usage: node resolve_workspace_worker_conflict.mjs <workspace-file> <base-file> <output-file>');
  }
  const [workspaceSource, baseSource] = await Promise.all([
    readFile(workspacePath, 'utf8'),
    readFile(basePath, 'utf8')
  ]);
  await writeFile(outputPath, resolveWorkspaceWorkerConflict(workspaceSource, baseSource));
}
