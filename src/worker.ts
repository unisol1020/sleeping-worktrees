import type { OrcaWorkerApi } from 'orca/worker'
import type { SleepingWorktree } from './protocol'

export async function listSleeping(orca: OrcaWorkerApi): Promise<SleepingWorktree[]> {
  const { workspaces } = await orca.host.call('workspace.list', { includeStatus: true })
  return workspaces
    .filter((w) => w.kind === 'worktree' && w.status?.terminalCount === 0)
    .map((w) => ({
      id: w.id,
      name: w.name,
      project: w.project ?? null,
      branch: w.branch,
      lastActivityAt: w.status?.lastActivityAt ?? null
    }))
    .sort((a, b) => (b.lastActivityAt ?? 0) - (a.lastActivityAt ?? 0))
}

export default function activate(orca: OrcaWorkerApi): void {
  orca.panels.handle('sleeping.list', async () => ({ worktrees: await listSleeping(orca) }))
  orca.panels.handle('sleeping.open', async ({ id }) =>
    orca.host.call('workspace.open', { workspaceId: id })
  )
  const changed = () => orca.panels.post('sleeping.changed', {})
  orca.events.on('workspace.changed', changed)
  orca.events.on('workspace.created', changed)
  orca.events.on('workspace.removed', changed)
}
