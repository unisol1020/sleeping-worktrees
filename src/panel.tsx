import {
  atom,
  Badge,
  Button,
  EmptyState,
  Heading,
  List,
  ListItem,
  plugin,
  read,
  Row,
  set,
  Spinner,
  Stack,
  Text,
  type PanelContext
} from 'orca'
import type { SleepingWorktree } from './protocol'

const worktrees = atom<SleepingWorktree[] | null>(null)
const failed = atom(false)

async function refresh(): Promise<void> {
  try {
    const answer = await plugin.request('sleeping.list')
    set(worktrees, answer.worktrees)
    set(failed, false)
  } catch {
    set(failed, true)
  }
}

async function wake(id: string): Promise<void> {
  await plugin.request('sleeping.open', { id })
  await refresh()
}

export function setup(ctx: PanelContext): void {
  ctx.subscriptions.push(plugin.on('sleeping.changed', () => void refresh()))
  void refresh()
}

function describe(w: SleepingWorktree): string {
  return [w.project, w.branch].filter(Boolean).join(' · ')
}

export default function Panel() {
  const list = read(worktrees)
  if (read(failed)) {
    return (
      <EmptyState title="Couldn't load worktrees" icon="warning">
        <Button onPress={refresh}>Try again</Button>
      </EmptyState>
    )
  }
  if (list === null) return <Spinner label="Loading sleeping worktrees" />
  return (
    <Stack gap="md">
      <Row justify="between">
        <Heading>Sleeping</Heading>
        <Row gap="xs">
          <Badge tone="accent">{String(list.length)}</Badge>
          <Button variant="ghost" icon="refresh" tooltip="Refresh" onPress={refresh}>
            Refresh
          </Button>
        </Row>
      </Row>
      {list.length === 0 ? (
        <EmptyState title="Nothing is asleep" icon="check" />
      ) : (
        <List label="Sleeping worktrees">
          {list.map((w) => (
            <ListItem key={w.id} title={w.name} description={describe(w)} icon="branch" onPress={() => wake(w.id)} />
          ))}
        </List>
      )}
      <Text muted size="xs">
        Click one to open and wake it.
      </Text>
    </Stack>
  )
}
