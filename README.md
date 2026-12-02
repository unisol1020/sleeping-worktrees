# Sleeping Worktrees

An Orca sidebar tab that lists only your sleeping worktrees, newest first. Click one to open and wake it.

A worktree counts as sleeping when it has no terminals running. The list refreshes when workspaces open, close, get created or get removed, and there is a Refresh button.

Pairs well with Orca's agent sleep setting (Settings → Experimental), which puts idle finished agents to sleep after a timeout.

## Install

```sh
orca plugin install unisol1020/sleeping-worktrees
```

Asks for `workspace:read` (list worktrees and their terminal count) and `workspace:write` (open the one you click).

## Develop

```sh
orca plugin test .
orca plugin check .
npx tsc -p .
```

## License

MIT
