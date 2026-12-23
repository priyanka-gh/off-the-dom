// The web side of "The New Architecture": the same component with a div, in Chrome.
import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
const t0 = performance.now();
const at = () => `${String(Math.round(performance.now() - t0)).padStart(5)} ms`;
window.logs = [];
const log = (s) => window.logs.push(s);
function App() {
  const box = useRef(null);
  useLayoutEffect(() => {
    const el = box.current, r = el.getBoundingClientRect();
    log(`${at()}  useLayoutEffect: getBoundingClientRect() = x ${r.x}, y ${r.y}, width ${r.width}, height ${r.height}`);
    log(`${at()}  useLayoutEffect: nodeName ${el.nodeName}, offsetWidth ${el.offsetWidth}, parent ${el.parentNode?.nodeName}, children ${el.childNodes.length}`);
    const start = performance.now();
    for (let i = 0; i < 1000; i++) el.getBoundingClientRect();
    log(`${at()}  1000 getBoundingClientRect() calls took ${(performance.now() - start).toFixed(1)} ms`);
  }, []);
  return (
    <div style={{ padding: 40, paddingTop: 120 }}>
      <div ref={box} style={{ width: 200, height: 80, background: '#a993ff', transform: 'scale(1.5)' }}><span>a box</span></div>
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
