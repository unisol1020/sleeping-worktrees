import { assert, mockHost, mount, test } from 'orca/testing'
import * as panel from './panel'

test('lists sleeping worktrees and wakes the one pressed', async () => {
  const opened: string[] = []
  let worktrees = [
    { id: 'a', name: 'swordtail', project: 'mono', branch: 'swordtail', lastActivityAt: 2 },
    { id: 'b', name: 'barb', project: 'mono', branch: 'barb', lastActivityAt: 1 }
  ]
  const host = mockHost({
    requests: {
      'sleeping.list': () => ({ worktrees }),
      'sleeping.open': ({ id }) => {
        opened.push(id)
        worktrees = worktrees.filter((w) => w.id !== id)
        return { opened: true }
      }
    }
  })
  const view = await mount(panel, { host })
  assert.equal(view.find({ role: 'status' })?.text, '2')
  await view.press({ label: /swordtail/ })
  assert.deepEqual(opened, ['a'])
  assert.equal(view.find({ role: 'status' })?.text, '1')
  assert.deepEqual(view.errors, [])
  await view.unmount()
})
