import { open, change, front } from '../examples/windows/stack.ts';
import { readFileSync, writeFileSync } from 'node:fs';

const app = id => ({id, minimized:false, maximized:false});
const a = open([], app('A'));
const b = open(a, app('B'));
const c = change(b, 'B', 'minimize');
const frames = [[a,'Open A'],[b,'Open B'],[c,'Minimize B']];
const image = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="260" viewBox="0 0 960 260">
<title>Active window after each action</title>
<rect width="960" height="260" rx="12" fill="#0a162d"/>
${frames.map(([state,label],i)=>{
  const active = front(state);
  const windows = state.filter(w=>!w.minimized).map(w=>{
    const x = w.id==='A'?42:110;
    const y = w.id==='A'?30:62;
    const fill = w===active?'#ff592c':'#8aa4e0';
    return `<g transform="translate(${x} ${y})"><rect width="164" height="105" rx="9" fill="#0a162d" stroke="${fill}" stroke-width="3"/><path d="M0 23H164" stroke="${fill}" stroke-width="3"/><circle cx="13" cy="12" r="5" fill="${fill}"/><text x="82" y="81" font-size="50" fill="${fill}">${w.id}</text></g>`;
  }).join('');
  return `<g transform="translate(${320*i} 0)" font-family="monospace" text-anchor="middle">${windows}<text x="160" y="221" fill="#fff3d9" font-size="27">${label}</text></g>`;
}).join('\n')}
</svg>\n`;
const dest = new URL('../assets/trace.svg', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(dest,'utf8') !== image) throw Error('Run node --experimental-strip-types scripts/trace.mjs');
} else writeFileSync(dest,image);
