[Try the window playground](demo/AB.md) · [Code index](../README.md) · [TypeScript](stack.ts) · [Tests](stack.test.mjs)

# Which window should Escape close?

In [Insight OS](https://github.com/Christianwab2027/christian-hansen-os/blob/3988abe96f2a0daa6cf8a7b7333ed7d04e11879c/app/page.tsx#L764-L833), launch The Insight, then InsightLRN. Minimize InsightLRN. The Insight stays on screen, but its title bar loses the active state. Pressing Escape still closes it.

![The Insight is active, then InsightLRN opens above it, then minimizing InsightLRN restores The Insight](../../assets/trace.svg)

## Why the two controls disagreed

The original Escape handler chose the highest visible window. The highlight checked the maximum stacking value across every open window. A minimized window could still have the largest value.

The proposed change keeps one ordered array. Activating an app moves its entry to the end. Both Escape and the title bar use [front](stack.ts), which scans backwards and skips minimized entries. This is visual stacking. It does not manage browser keyboard focus.

## What the tests establish

```sh
node --experimental-strip-types --test examples/windows/stack.test.mjs
```

The [last test](stack.test.mjs) enumerates five actions in sequence. Each step offers seven choices, opening, raising or minimizing either window, or pressing Escape. After every step it compares the stack to a separate timestamp model. That makes 7⁵ = 16,807 complete sequences. Zoom and geometry have separate examples. This is bounded testing with two IDs.

| After minimizing InsightLRN | Highlighted title |
|---|---|
| Original build, 1360 px | None |
| Proposed patch, 1360 px | The Insight |
| Proposed patch, 390 px | The Insight |

These observations come from local Chrome runs against production builds. The public repository link points to the original revision. The proposed fix is included here as a standalone module.
