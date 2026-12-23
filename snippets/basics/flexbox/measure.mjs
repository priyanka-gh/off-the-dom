// Measures every case in cases.mjs twice and prints the boxes it found:
//   web:    real Chrome (through playwright-core), getBoundingClientRect
//   native: yoga-layout, the layout engine React Native uses, with React Native's defaults
// Run from snippets/_verify:  node ../basics/flexbox/measure.mjs
import { createRequire } from 'node:module';
import { cases } from './cases.mjs';

const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const { default: Yoga } = await import(require.resolve('yoga-layout'));
const { readFileSync } = await import('node:fs');
const yogaVersion = JSON.parse(readFileSync(new URL('../../_verify/node_modules/yoga-layout/package.json', import.meta.url))).version;

const CHROME = process.env.CHROME_PATH;
const browser = await chromium.launch(CHROME ? { executablePath: CHROME } : {});
const page = await browser.newPage();
console.log(`chrome ${browser.version()}, yoga-layout ${yogaVersion}\n`);

const E = {
  flexDirection: { row: Yoga.FLEX_DIRECTION_ROW, column: Yoga.FLEX_DIRECTION_COLUMN },
  position: { absolute: Yoga.POSITION_TYPE_ABSOLUTE, relative: Yoga.POSITION_TYPE_RELATIVE },
};

function build(spec, ids) {
  const node = Yoga.Node.create();
  if (spec.id) ids.push([spec.id, node]);
  const s = spec.style ?? {};
  if (s.width !== undefined) node.setWidth(s.width);
  if (s.height !== undefined) node.setHeight(s.height);
  if (s.flexDirection) node.setFlexDirection(E.flexDirection[s.flexDirection]);
  if (s.flex !== undefined) node.setFlex(s.flex);
  if (s.flexShrink !== undefined) node.setFlexShrink(s.flexShrink);
  if (s.padding !== undefined) node.setPadding(Yoga.EDGE_ALL, s.padding);
  if (s.borderWidth !== undefined) node.setBorder(Yoga.EDGE_ALL, s.borderWidth);
  if (s.marginTop !== undefined) node.setMargin(Yoga.EDGE_TOP, s.marginTop);
  if (s.marginLeft !== undefined) node.setMargin(Yoga.EDGE_LEFT, s.marginLeft);
  if (s.position) node.setPositionType(E.position[s.position]);
  if (s.top !== undefined) node.setPosition(Yoga.EDGE_TOP, s.top);
  if (s.left !== undefined) node.setPosition(Yoga.EDGE_LEFT, s.left);
  (spec.children ?? []).forEach((child, i) => node.insertChild(build(child, ids), i));
  return node;
}

// Yoga reports positions relative to the parent; add them up for page coordinates.
function absolute(node) {
  let x = 0, y = 0;
  for (let n = node; n; n = n.getParent()) {
    x += n.getComputedLeft();
    y += n.getComputedTop();
  }
  return { x, y, w: node.getComputedWidth(), h: node.getComputedHeight() };
}

const fmt = (id, b) => `  ${id.padEnd(6)} x=${String(b.x).padStart(4)} y=${String(b.y).padStart(4)} w=${String(b.w).padStart(4)} h=${String(b.h).padStart(4)}`;

for (const c of cases) {
  console.log(`== ${c.id}: ${c.about}`);

  await page.setContent(`<!doctype html><style>body{margin:0}${c.css}</style>${c.html}`);
  const web = await page.evaluate(() =>
    [...document.querySelectorAll('[id]')].map((el) => {
      const r = el.getBoundingClientRect();
      return [el.id, { x: r.x, y: r.y, w: r.width, h: r.height }];
    })
  );
  console.log('web (chrome)');
  for (const [id, b] of web) console.log(fmt(id, b));

  const ids = [];
  const root = build(c.native, ids);
  root.calculateLayout(undefined, undefined, Yoga.DIRECTION_LTR);
  console.log('native (yoga)');
  for (const [id, node] of ids) console.log(fmt(id, absolute(node)));
  root.freeRecursive();
  console.log('');
}

await browser.close();
