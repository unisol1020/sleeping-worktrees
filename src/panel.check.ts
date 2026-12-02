import { defineCheck } from 'orca/testing'

const row = (id: string, terminalCount: number) => ({
  id,
  kind: 'worktree',
  name: id,
  project: 'mono',
  path: `/w/${id}`,
  branch: id,
  hostId: 'local',
  status: { state: 'inactive', unread: false, terminalCount, lastActivityAt: 1 }
})

export default defineCheck({
  empty: { results: { 'workspace.list': { workspaces: [], truncated: false } } },
  some: {
    results: { 'workspace.list': { workspaces: [row('swordtail', 0), row('barb', 0), row('busy', 1)], truncated: false } }
  }
})
