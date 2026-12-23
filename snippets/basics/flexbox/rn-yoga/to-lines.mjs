// Writes cases.mjs in the line format main.cpp reads.
import { cases } from '../cases.mjs';
for (const c of cases) {
  console.log(`case ${c.id}: ${c.about}`);
  const walk = (spec, parent, out) => {
    const index = out.length;
    out.push(`node ${parent} ${spec.id ?? '-'} ${Object.entries(spec.style ?? {}).map(([k, v]) => `${k}=${v}`).join(' ')}`.trim());
    for (const child of spec.children ?? []) walk(child, index, out);
    return out;
  };
  for (const l of walk(c.native, -1, [])) console.log(l);
  console.log('end');
}
