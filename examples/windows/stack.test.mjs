import test from 'node:test';
import assert from 'node:assert/strict';
import { open, change, front, escape } from './stack.ts';

const windowFor = (id, x = 0) => ({ id, x, minimized: false, maximized: false });
const pair = () => [windowFor('A', 40), windowFor('B')];

test('minimize the front window, then Escape closes the highlighted survivor', () => {
  const stack = change(pair(), 'B', 'minimize');
  assert.equal(front(stack).id, 'A');
  assert.deepEqual(escape(stack), [{ ...windowFor('B'), minimized: true }]);
});

test('Escape leaves dock entries intact when everything is minimized', () => {
  const stack = change(change(pair(), 'B', 'minimize'), 'A', 'minimize');
  assert.equal(front(stack), undefined);
  assert.equal(escape(stack), stack);
  assert.equal(change(stack, 'B', 'raise'), stack);
});

test('reopening reuses the old geometry and zoom', () => {
  const stack = change(change(pair(), 'A', 'zoom'), 'A', 'minimize');
  const restored = open(stack, windowFor('A', 99));
  assert.equal(restored.length, 2);
  assert.deepEqual(front(restored), { ...windowFor('A', 40), maximized: true });
});

test('updates do not mutate their input', () => {
  const stack = Object.freeze(pair().map(Object.freeze));
  assert.equal(front(change(stack, 'A', 'raise')).id, 'A');
  assert.equal(front(change(stack, 'A', 'zoom')).maximized, true);
  assert.equal(change(stack, 'missing', 'close'), stack);
  assert.deepEqual(stack, pair());
});

test('all five-step traces on two windows match a timestamp-based oracle', () => {
  // Independent model: timestamp the last activation of each visible id.
  // Seven actions per step give 7 ** 5 = 16,807 complete traces.
  const actions = ['open A','open B','minimize A','minimize B','raise A','raise B','escape'];
  let leaves = 0;
  function walk(stack, times, depth) {
    if (depth === 5) { leaves++; return; }
    for (const event of actions) {
      const [kind, id] = event.split(' ');
      const clock = new Map(times);
      const newest = () => [...clock].filter(([,t]) => t > 0).sort((a,b) => b[1]-a[1])[0]?.[0];
      if (kind === 'open' || (kind === 'raise' && clock.get(id))) clock.set(id, depth + 1);
      if (kind === 'minimize' && clock.has(id)) clock.set(id, 0);
      if (kind === 'escape') clock.delete(newest());
      const next = kind === 'open' ? open(stack, windowFor(id)) :
        kind === 'escape' ? escape(stack) : change(stack, id, kind);
      assert.equal(front(next)?.id, newest());
      assert.equal(next.length, clock.size);
      assert.equal(new Set(next.map(w => w.id)).size, next.length);
      for (const w of next) {
        assert.ok(clock.has(w.id));
        assert.equal(w.minimized, clock.get(w.id) === 0);
      }
      walk(next, clock, depth + 1);
    }
  }
  walk([], new Map(), 0);
  assert.equal(leaves, 16807);
});
