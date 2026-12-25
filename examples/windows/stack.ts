// Array order is back to front. Minimizing keeps a window in the dock.
type Entry = { id: string; minimized: boolean; maximized: boolean };

export function front<T extends Entry>(stack: readonly T[]): T | undefined {
  for (let i = stack.length - 1; i >= 0; i--) {
    if (!stack[i].minimized) return stack[i];
  }
}

export function open<T extends Entry>(stack: T[], entry: T): T[] {
  const current = stack.find(w => w.id === entry.id);
  // A second launch restores the old position, size and zoom.
  const next = current ?? entry;
  return [...stack.filter(w => w.id !== entry.id), { ...next, minimized: false }];
}

export function change<T extends Entry>(
  stack: T[],
  id: T["id"],
  action: "raise" | "zoom" | "minimize" | "close",
): T[] {
  const window = stack.find(w => w.id === id);
  if (!window) return stack;
  if (action === "close") return stack.filter(w => w.id !== id);
  if (window.minimized) return stack;
  if (action === "minimize") {
    return stack.map(w => w.id === id ? { ...w, minimized: true } : w);
  }
  if (action === "raise" && front(stack) === window) return stack;
  const next = action === "zoom" ? { ...window, maximized: !window.maximized } : window;
  return [...stack.filter(w => w.id !== id), next];
}

export function escape<T extends Entry>(stack: T[]): T[] {
  const top = front(stack);
  return top ? change(stack, top.id, "close") : stack;
}
