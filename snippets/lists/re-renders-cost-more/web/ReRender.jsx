// The web side of "Why re-renders cost more on a phone": the same tree with
// div and span, the same 20 ticks, the same measurements. bundled by
// web.mjs with esbuild (React DOM 19.3.1, development build).
import { memo, Profiler, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

const rows = Array.from({ length: 140 }, (_, i) => ({ id: String(i), title: `Row ${i + 1}`, body: `Some detail text for row ${i + 1}` }));
let rowRenders = 0;
function RowView({ title, body, style }) {
  rowRenders++;
  return (
    <div style={{ padding: 14, borderBottom: '1px solid #eee', ...style }}>
      <span style={{ fontWeight: 'bold', display: 'block' }}>{title}</span>
      <span style={{ display: 'block' }}>{body}</span>
    </div>
  );
}
const MemoRow = memo(RowView);

function App({ variant, done }) {
  const [tick, setTick] = useState(0);
  const renderTimes = useRef([]), frameTimes = useRef([]), setAt = useRef(0), rendersAtStart = useRef(0);
  useEffect(() => {
    let n = 0;
    const start = setTimeout(() => {
      rendersAtStart.current = rowRenders;
      const id = setInterval(() => { setAt.current = performance.now(); setTick((t) => t + 1); if (++n === 20) clearInterval(id); }, 300);
    }, 1000);
    return () => clearTimeout(start);
  }, []);
  useEffect(() => {
    if (tick === 0) return;
    requestAnimationFrame(() => {
      frameTimes.current.push(performance.now() - setAt.current);
      if (tick === 20) {
        const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
        done(`${variant}: 20 updates, rows rendered per update ${((rowRenders - rendersAtStart.current) / 20).toFixed(0)}, ` +
          `React render ${avg(renderTimes.current)} ms avg, update to next frame ${avg(frameTimes.current)} ms avg`);
      }
    });
  }, [tick]);
  return (
    <Profiler id="list" onRender={(_, phase, actual) => { if (phase === 'update') renderTimes.current.push(actual); }}>
      <div style={{ height: '100vh', overflow: 'auto' }}>
        <div style={{ padding: 14, fontSize: 18 }}>{variant}: tick {tick}</div>
        {rows.map((r) =>
          variant === 'plain' ? <RowView key={r.id} title={r.title} body={r.body} />
          : variant === 'memo' ? <MemoRow key={r.id} title={r.title} body={r.body} />
          : <MemoRow key={r.id} title={r.title} body={r.body} style={{ backgroundColor: '#fff' }} />)}
      </div>
    </Profiler>
  );
}

window.runVariant = (variant) => new Promise((done) => {
  rowRenders = 0;
  const el = document.createElement('div'); document.body.replaceChildren(el);
  createRoot(el).render(<App variant={variant} done={done} />);
});
