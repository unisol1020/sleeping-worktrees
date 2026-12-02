import { assert, mockHost, mountWorker, test } from 'orca/testing'
import * as main from './worker'

const row = (id: string, terminalCount: number, lastActivityAt: number, kind = 'worktree') => ({
  id,
  kind,
  name: id,
  project: 'mono',
  path: `/w/${id}`,
  branch: id,
  hostId: 'local',
  status: { state: 'inactive', unread: false, terminalCount, lastActivityAt }
})

test('lists only worktrees with nothing running, newest first, and opens one', async () => {
  const host = mockHost({
    results: {
      'workspace.list': {
        workspaces: [row('old', 0, 1), row('busy', 2, 9), row('new', 0, 5), row('folder', 0, 7, 'folder')],
        truncated: false
      },
      'workspace.open': { opened: true }
    }
  })
  const worker = await mountWorker(main, { host })
  const { worktrees } = await worker.request('sleeping.list')
  assert.deepEqual(
    worktrees.map((w) => w.id),
    ['new', 'old']
  )
  assert.deepEqual(await worker.request('sleeping.open', { id: 'new' }), { opened: true })
  assert.deepEqual(host.callsOf('workspace.open'), [{ workspaceId: 'new' }])
  assert.deepEqual(worker.refusals, [])
  await worker.deactivate()
})
