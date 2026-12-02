export {}

export type SleepingWorktree = {
  id: string
  name: string
  project: string | null
  branch: string | null
  lastActivityAt: number | null
}

declare module 'orca' {
  interface PluginRequests {
    'sleeping.list': { output: { worktrees: SleepingWorktree[] } }
    'sleeping.open': { input: { id: string }; output: { opened: boolean } }
  }
  interface PluginPanelEvents {
    'sleeping.changed': Record<string, never>
  }
}
