// The layouts measured in "Flexbox, the only layout there is".
// Each case is written twice: the CSS a web developer would write, and the
// React Native style object the same developer would write after porting it.
// Both sides are measured by measure.mjs: the web side in Chrome, the native
// side in Yoga, the layout engine React Native uses.

export const cases = [
  {
    id: 'direction',
    about: 'A row of three boxes, ported as written (display: flex dropped, since every RN view is flex)',
    css: `
      .box { display: flex; width: 300px; }
      .box > div { width: 80px; height: 40px; }`,
    html: `<div class="box"><div id="a"></div><div id="b"></div><div id="c"></div></div>`,
    native: { style: { width: 300 }, children: [
      { id: 'a', style: { width: 80, height: 40 } },
      { id: 'b', style: { width: 80, height: 40 } },
      { id: 'c', style: { width: 80, height: 40 } },
    ] },
  },
  {
    id: 'shrink',
    about: 'Three 150-wide boxes in a 300-wide row',
    css: `
      .box { display: flex; width: 300px; }
      .box > div { width: 150px; height: 40px; }`,
    html: `<div class="box"><div id="a"></div><div id="b"></div><div id="c"></div></div>`,
    native: { style: { width: 300, flexDirection: 'row' }, children: [
      { id: 'a', style: { width: 150, height: 40 } },
      { id: 'b', style: { width: 150, height: 40 } },
      { id: 'c', style: { width: 150, height: 40 } },
    ] },
  },
  {
    id: 'shrink-fixed',
    about: 'The same row, with flexShrink: 1 added to each box on the native side',
    css: `
      .box { display: flex; width: 300px; }
      .box > div { width: 150px; height: 40px; }`,
    html: `<div class="box"><div id="a"></div><div id="b"></div><div id="c"></div></div>`,
    native: { style: { width: 300, flexDirection: 'row' }, children: [
      { id: 'a', style: { width: 150, height: 40, flexShrink: 1 } },
      { id: 'b', style: { width: 150, height: 40, flexShrink: 1 } },
      { id: 'c', style: { width: 150, height: 40, flexShrink: 1 } },
    ] },
  },
  {
    id: 'box-sizing',
    about: 'A card with width 100, padding 20 and a 2-wide border',
    css: `
      .card { width: 100px; padding: 20px; border: 2px solid; }`,
    html: `<div class="card" id="card"></div>`,
    native: { style: {}, children: [
      { id: 'card', style: { width: 100, padding: 20, borderWidth: 2 } },
    ] },
  },
  {
    id: 'absolute',
    about: 'An absolutely positioned badge inside a wrapper that has no position set',
    css: `
      body { margin: 0; }
      .wrap { margin: 30px 0 0 50px; width: 200px; height: 100px; }
      .badge { position: absolute; top: 0; left: 0; width: 20px; height: 20px; }`,
    html: `<div class="wrap" id="wrap"><div class="badge" id="badge"></div></div>`,
    native: { style: { width: 400, height: 400 }, children: [
      { id: 'wrap', style: { marginTop: 30, marginLeft: 50, width: 200, height: 100 }, children: [
        { id: 'badge', style: { position: 'absolute', top: 0, left: 0, width: 20, height: 20 } },
      ] },
    ] },
  },
  {
    id: 'min-size',
    about: 'A sidebar and a flex: 1 main area holding something 400 wide',
    css: `
      .row { display: flex; width: 300px; }
      .side { width: 100px; }
      .main { flex: 1; }
      .wide { width: 400px; height: 40px; }`,
    html: `<div class="row"><div class="side" id="side"></div><div class="main" id="main"><div class="wide" id="wide"></div></div></div>`,
    native: { style: { width: 300, flexDirection: 'row' }, children: [
      { id: 'side', style: { width: 100 } },
      { id: 'main', style: { flex: 1 }, children: [{ id: 'wide', style: { width: 400, height: 40 } }] },
    ] },
  },
];
