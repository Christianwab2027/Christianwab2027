// Generate a browsable state graph with plain Markdown links and local SVGs.
// Every transition uses the same module as the regression tests.
import { front, open, change, escape } from '../examples/windows/stack.ts';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../examples/windows/demo/', import.meta.url));
const check = process.argv.includes('--check');
if (!check) mkdirSync(dir, {recursive:true});
const outputs = new Set();
function emit(name, contents) {
  outputs.add(name);
  if (!check) writeFileSync(dir + name, contents);
  else if (readFileSync(dir + name, 'utf8') !== contents) throw Error('Stale demo file ' + name);
}

const names = {A:'The Insight', B:'InsightLRN'};
const ids = Object.keys(names);
const launch = (stack,id) => open(stack, {id, minimized:false, maximized:false});
const visible = stack => stack.filter(w=>!w.minimized);
// Hidden entries are always raised on restore, so their relative order is irrelevant.
function key(stack) {
  const shown = visible(stack).map(w=>w.id).join('') || 'empty';
  const hidden = stack.filter(w=>w.minimized).map(w=>w.id).sort().join('');
  return shown + (hidden ? '-hidden-' + hidden : '');
}

function draw(stack) {
  const active = front(stack);
  const frames = visible(stack).map(w=>{
    const accent = w===active ? '#ff602f' : '#91b0ee';
    const pos = w.id==='A' ? '48 34' : '354 109';
    return `<g transform="translate(${pos})">
      <rect width="488" height="203" rx="13" stroke="${accent}" fill="#0a162d" stroke-width="3"/>
      <path fill="${accent}" d="M0 13Q0 0 13 0H475Q488 0 488 13V55H0Z"/>
      <text x="22" y="37" fill="#0a162d" font-size="28" font-weight="bold">${w.id} / ${names[w.id]}</text>
      <circle cx="451" cy="27" r="9" stroke="#0a162d" stroke-width="3" fill="${w===active?'#0a162d':accent}"/>
      <path d="M24 89H224 M24 124H424 M24 159H306" stroke="${accent}" stroke-width="10"/>
    </g>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="890" height="412" viewBox="0 0 890 412">
  <title>Active window — ${active?.id ?? 'none'}</title>
  <defs><pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#455473"/></pattern></defs>
  <rect width="890" height="412" rx="12" fill="#0a162d"/><rect width="890" height="340" fill="url(#dots)"/>
  <g font-family="monospace">
    ${frames || '<text x="445" y="182" text-anchor="middle" fill="#aac0f3" font-size="36">No visible windows</text>'}
    <path d="M0 340H890" stroke="#455473" stroke-width="2"/>
    ${ids.map((id,i)=>{
      const w=stack.find(w=>w.id===id);
      const label=!w?'closed':w.minimized?'minimized':w===active?'active':'behind';
      return `<text x="${i*420+48}" y="386" font-size="30" fill="${w && w===active?'#ff693f':'#fff3d9'}">${id} · ${label}</text>`;
    }).join('\n')}
  </g>
</svg>\n`;
}

const start = launch(launch([],'A'),'B');
const states = new Map([[key(start), start]]);
for (const [name, stack] of states) {
  const links = [];
  function add(label, next) {
    const to = key(next);
    if (name === to) return;
    if (!states.has(to)) states.set(to,next);
    links.push(`[${label}](${to}.md)`);
  }
  const active = front(stack);
  if (active) {
    add('Minimize '+active.id, change(stack,active.id,'minimize'));
    add('Escape',escape(stack));
  }
  for (const id of ids) {
    const w=stack.find(item=>item.id===id);
    if (!w || w.minimized) add((w?'Restore ':'Open ') + id,launch(stack,id));
    else if (w!==active) add('Raise '+id,change(stack,id,'raise'));
  }
  const info = active ? 'Escape closes **'+names[active.id]+'**.' : 'Escape leaves the stack unchanged.';
  const hint = name==='AB' ? 'Choose **Minimize B**, then **Escape**. Which window stays in the dock?' :
    name==='A-hidden-B' ? 'B stays in the dock. A now has the active title bar.' :
    name==='empty-hidden-B' ? 'Only B remains, minimized. Restore B to bring it back.' : 'Choose an action to change the stack.';
  emit(name+'.svg',draw(stack));
  emit(name+'.md',`[← Window focus](../README.md) · [TypeScript](../stack.ts) · [Generator](../../../scripts/demo.mjs)

# Window playground

${hint}

![${name.replaceAll('-',' ')}. Active window is ${active?.id??'none'}.](${name}.svg)

${links.join('  ·  ')}

${info} Each link opens a frame generated from the TypeScript model.

[Reset both windows](AB.md) · [Back to the profile](../../../README.md)
`);
}
if (states.size!==10 || readdirSync(dir).some(f=>!outputs.has(f))) throw Error('Unexpected demo state set');
console.log(states.size, 'window states');
